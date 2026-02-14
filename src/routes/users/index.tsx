import { component$ } from "@qwik.dev/core";
import { routeLoader$, type DocumentHead } from "@qwik.dev/router";

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role?: string;
  image: string;
  company: {
    name: string;
    title: string;
  };
}

interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

// Real API call to DummyJSON
const fetchUsers = async (): Promise<UsersResponse> => {
  const response = await fetch("https://dummyjson.com/users?limit=10");

  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.status}`);
  }

  return response.json();
};

// Route loader - data fetched on server, serialized and sent to client
export const useUsers = routeLoader$(async () => {
  const startTime = Date.now();
  const data = await fetchUsers();
  const fetchTime = Date.now() - startTime;

  return {
    users: data.users,
    total: data.total,
    fetchTime,
    timestamp: new Date().toISOString(),
  };
});

export default component$(() => {
  const usersData = useUsers();

  return (
    <div class="users-page">
      <h1>Users ({usersData.value.total} total)</h1>
      <p class="meta">
        Data fetched in {usersData.value.fetchTime}ms at{" "}
        {new Date(usersData.value.timestamp).toLocaleTimeString()} from{" "}
        <code>dummyjson.com</code>
      </p>
      <p class="hint">
        Notice how fast the navigation is - Qwik's resumability means no
        hydration overhead!
      </p>

      <div class="users-grid">
        {usersData.value.users.map((user) => (
          <div key={user.id} class="user-card">
            <img
              src={user.image}
              alt={`${user.firstName} ${user.lastName}`}
              class="user-avatar"
              loading="lazy"
            />
            <div class="user-info">
              <h3>
                {user.firstName} {user.lastName}
              </h3>
              <p class="user-email">{user.email}</p>
              <p class="user-company">{user.company.name}</p>
              <p class="user-title">{user.company.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export const head: DocumentHead = {
  title: "Users | Qwik SPA Demo",
  meta: [
    {
      name: "description",
      content: "Users page with real API data fetching from dummyjson.com",
    },
  ],
};
