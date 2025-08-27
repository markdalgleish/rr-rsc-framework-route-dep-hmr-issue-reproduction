import { message } from "./message";

export default function ClientFirstRoute() {
  return (
    <>
      <h1>Client-first route</h1>
      <input type="text" placeholder="Type here to test HMR" />
      <p>{message}</p>
    </>
  );
}
