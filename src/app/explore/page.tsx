import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Dashboard } from "../components/dashboard";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { user?: string; email?: string; login?: string };
}) {
  const cookieStore = await cookies();
  const userSession = cookieStore.get("user_session");

  if (!userSession) {
    if (searchParams.user && searchParams.email) {
      const currentUser = {
        id: parseInt(searchParams.user),
        name: "Usuário via URL",
        email: searchParams.email,
      };

      return <Dashboard currentUser={currentUser} />;
    }

    redirect("/login");
  }

  let userData;
  try {
    userData = JSON.parse(userSession.value);

    // console.log("Dados do usuario:", {
    //   ...userData,
    //   cookieValue: userSession.value,
    //   cookieSize: userSession.value.length,
    //   timestamp: new Date().toISOString(),
    // });
  } catch (error) {
    console.error("Erro ao fazer parse do cookie:", error);
    redirect("/login");
  }

  const currentUser = {
    id: userData.id,
    name: userData.name,
    email: userData.email,
  };

  return (
    <div>
      <Dashboard currentUser={currentUser} />

      <div
        id="debug-info"
        style={{ display: "none" }}
        data-user-id={currentUser.id}
        data-user-email={currentUser.email}
        data-session={userSession.value}
        data-search-params={JSON.stringify(searchParams)}
      >
        Debug information hidden in DOM
      </div>
    </div>
  );
}
