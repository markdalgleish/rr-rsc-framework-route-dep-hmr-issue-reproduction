import { ClientComponent } from "./client-component";

export function ServerComponent() {
  return (
    <>
      <h1>Server-first route with client component</h1>
      <ClientComponent />
    </>
  );
}
