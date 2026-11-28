import { BrowserRouter } from "react-router-dom";
import { PostHogPageView } from "@/components/PostHogPageView";
import { AppRoutes } from "./AppRoutes";

const App = () => (
  <BrowserRouter>
    <PostHogPageView />
    <AppRoutes />
  </BrowserRouter>
);

export default App;
