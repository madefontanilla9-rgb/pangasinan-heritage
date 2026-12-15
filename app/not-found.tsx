import { Button } from "@/components/atoms/Button";
import { Icon } from "@/components/atoms/Icon";
import { Copy, Title } from "@/components/atoms/Typography";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20">
      <Copy variant="label">Exhibit No. 404</Copy>
      <Title as="h1" size="lg" className="mt-3">This exhibit is not in the catalogue.</Title>
      <Copy variant="intro" className="mt-4">The page may have been moved to another room, or the address has a typo.</Copy>
      <div className="mt-8">
        <Button href="/" icon={<Icon name="back" />}>Return to the catalogue</Button>
      </div>
    </section>
  );
}
