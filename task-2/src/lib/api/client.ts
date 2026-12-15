import "server-only";
//  a guard used to ensure a module can only be imported and executed on the server
export type ApiErrorCode =
  | "CONFIGURATION_ERROR"
  | "HTTP_ERROR"
  | "INVALID_RESPONSE"
  | "NETWORK_ERROR";

type ApiErrorOptions = Readonly<{
  code: ApiErrorCode;
  status?: number;
  retryAfterSeconds?: number;
}>;

export class ApiError extends Error {
  readonly code: ApiErrorCode;
  readonly status: number | undefined;
  readonly retryAfterSeconds: number | undefined;

  constructor(message: string, { code, status, retryAfterSeconds }: ApiErrorOptions) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

type ResponseValidator<T> = (value: unknown) => value is T;

function getApiBaseUrl(): URL {
  const configuredUrl = process.env.API_BASE_URL?.trim();

  if (!configuredUrl) {
    throw new ApiError("API_BASE_URL is not configured.", {
      code: "CONFIGURATION_ERROR",
    });
  }

  let url: URL;

  try {
    url = new URL(configuredUrl);
  } catch {
    throw new ApiError("API_BASE_URL must be a valid HTTP or HTTPS URL.", {
      code: "CONFIGURATION_ERROR",
    });
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new ApiError("API_BASE_URL must be a valid HTTP or HTTPS URL.", {
      code: "CONFIGURATION_ERROR",
    });
  }

  return url;
}

export async function apiGet<T>(
  path: string,
  isValidResponse: ResponseValidator<T>,
): Promise<T> {
  const url = new URL(path, getApiBaseUrl());
  let response: Response;

  try {
    response = await fetch(url, {
      next: {
        revalidate: 300,
      },
      headers: {
        Accept: "application/json",
      },
    });
  } catch {
    throw new ApiError("Unable to connect to the product service.", {
      code: "NETWORK_ERROR",
    });
  }

  if (!response.ok) {
    if (response.status === 429) {
      const retryAfter = response.headers.get("Retry-After");
      let retryAfterSeconds: number | undefined;

      if (retryAfter !== null) {
        const seconds = /^\d+$/.test(retryAfter.trim())
          ? Number(retryAfter)
          : (Date.parse(retryAfter) - Date.now()) / 1000;
        if (Number.isFinite(seconds) && seconds >= 0) {
          retryAfterSeconds = Math.ceil(seconds);
        }
      }

      throw new ApiError("The product service is receiving too many requests. Please try again later.", {
        code: "HTTP_ERROR",
        status: response.status,
        retryAfterSeconds,
      });
    }

    throw new ApiError("The product service request failed.", {
      code: "HTTP_ERROR",
      status: response.status,
    });
  }

  let data: unknown;

  try {
    data = await response.json();
    // log the API response for debugging purposes
    // console.log("API Response:", JSON.stringify(data, null, 1)); //JSON.stringify(value, replacer(filter), space);
  } catch {
    throw new ApiError("The product service returned an invalid response.", {
      code: "INVALID_RESPONSE",
      status: response.status,
    });
  }

  if (!isValidResponse(data)) {
    throw new ApiError("The product service returned an invalid response.", {
      code: "INVALID_RESPONSE",
      status: response.status,
    });
  }

  return data;
}
