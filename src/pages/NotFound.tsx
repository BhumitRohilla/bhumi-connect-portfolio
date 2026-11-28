import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { btn, Container, Eyebrow } from "@/components/ui-kit";

const NotFound = () => (
  <Layout footer="home">
    <Container className="flex min-h-[55vh] flex-col items-start justify-center gap-4 py-24">
      <Eyebrow tone="amber">404</Eyebrow>
      <h1 className="text-[40px] leading-[1.06] sm:text-[56px]">Page not found</h1>
      <p className="text-[17px] text-text-2">The page you're looking for doesn't exist.</p>
      <Link to="/" className={`${btn.secondary} mt-4`}>
        Return to Home
      </Link>
    </Container>
  </Layout>
);

export default NotFound;
