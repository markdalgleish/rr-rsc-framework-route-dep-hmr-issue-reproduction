import { message } from "./message";

export function ServerComponent() {
  return (
    <>
      <h1>Server-first route</h1>
      <input type="text" placeholder="Type here to test HMR" />
      <p>{message}</p>
    </>
  );
}
