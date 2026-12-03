import { Redirect } from "expo-router";

const isLoggedIn = false;

export default function Index() {
  return isLoggedIn ? (
    <Redirect href="/(user)/dashboard" />
  ) : (
    <Redirect href="/signin" />
  );
}