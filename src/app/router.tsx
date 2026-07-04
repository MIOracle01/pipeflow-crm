import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./AppLayout";
import { BoardPage } from "@/pages/board/BoardPage";
import { ContactsPage } from "@/pages/contacts/ContactsPage";
import { NotFoundPage } from "@/pages/not-found/NotFoundPage";
import { ROUTES } from "@/shared/config/routes";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <BoardPage /> },
      { path: ROUTES.contacts.slice(1), element: <ContactsPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
