import { message } from "./message";

export function ClientComponent() {
  return (
    <>
      <input type="text" placeholder="Type here to test HMR" />
      <p>{message}</p>
    </>
  );
}
