import { Link, PageHead, useTitle } from "../components/ui";

const NotFound = () => {
  useTitle("Page not found");
  return (
  <>
    <PageHead title="This page isn’t here.">The link may be old, or the address mistyped.</PageHead>
    <section className="sec tight"><div className="wrap"><Link className="pill" to="/">Go to the home page</Link></div></section>
  </>
  );
};

export default NotFound;
