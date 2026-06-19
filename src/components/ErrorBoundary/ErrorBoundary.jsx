import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";

function ErrorBoundary() {
  const error = useRouteError();

  let title = "Something went wrong";
  let message = "An unexpected error occurred.";

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.statusText}`;
    message =
      error.status === 404
        ? "The page you are looking for does not exist."
        : error.data || message;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="mx-auto flex min-h-[60vh] w-full max-w-7xl flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-5xl font-bold text-blue-700">{title}</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300">{message}</p>
      <Link
        to="/"
        className="inline-flex items-center rounded-lg bg-blue-700 px-6 py-3 font-medium text-white hover:opacity-75"
      >
        Go back home
      </Link>
    </div>
  );
}

export default ErrorBoundary;
