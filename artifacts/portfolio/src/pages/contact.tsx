import { PageLayout } from "../components/layout/page-layout";
import { Contact } from "../components/sections/contact";

export default function ContactPage() {
  return (
    <PageLayout>
      <div className="pt-24">
        <Contact />
      </div>
    </PageLayout>
  );
}
