import { redirect } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";

// Each page is its own file, fetched before the page changes so there is never a blank screen.
const page = (load) => async () => ({ Component: (await load()).default });

// Links to the previous version of the site keep working.
const oldRoutes = ["terafac", "reliance", "quamin", "dantvilla", "amoli", "sciClub", "darpan", "acm"];

const Loading = () => <div className="loading" />;

const Failed = () => (
  <div className="failed">
    <h1>This page didn’t load.</h1>
    <p className="lead">Check your connection, then try again.</p>
    <button type="button" className="pill" onClick={() => window.location.reload()}>Reload</button>
  </div>
);

const routes = [
  {
    element: <Layout />,
    errorElement: <Failed />,
    HydrateFallback: Loading,
    children: [
      { path: "/", element: <Home /> },
      { path: "/experience", lazy: page(() => import("./pages/Experience")) },
      { path: "/experience/:slug", lazy: page(() => import("./pages/ExperienceDetail")) },
      { path: "/projects", lazy: page(() => import("./pages/Projects")) },
      { path: "/projects/:slug", lazy: page(() => import("./pages/ProjectDetail")) },
      { path: "/research", lazy: page(() => import("./pages/Research")) },
      { path: "/writing", lazy: page(() => import("./pages/Writing")) },
      { path: "/about", lazy: page(() => import("./pages/About")) },
      { path: "/contact", lazy: page(() => import("./pages/Contact")) },
      ...oldRoutes.map((r) => ({ path: `/${r}`, loader: () => redirect(`/experience/${r.toLowerCase()}`) })),
      { path: "*", lazy: page(() => import("./pages/NotFound")) },
    ],
  },
];

export default routes;
