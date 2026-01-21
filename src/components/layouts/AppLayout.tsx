import { Outlet, useNavigation } from "react-router";
import { Header } from "./Header";

export const Applayout = () => {
  const navigation = useNavigation();
  return (
    <>
      <Header></Header>

      {navigation.state === "loading" && <p>Loading...</p>}

      <main>
        <Outlet />
      </main>
    </>
  );
};
