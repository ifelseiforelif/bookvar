import { useRouteError, isRouteErrorResponse } from "react-router-dom";

export default function Error() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    // винятки через throw new Response()
    return (
      <div>
        {error.status} {error.statusText}
      </div>
    );
  }
  function isError(e: unknown): e is Error {
    return e instanceof Error;
  }
  if (isError(error)) {
    return <div>{error.message}</div>;
  }

  return <div>Unknown error</div>;
}
