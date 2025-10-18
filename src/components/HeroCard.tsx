import { Button, Card, CardBody, CardHeader } from '@heroui/react';

export default function HeroCard() {
  return (
    <Card className="max-w-[400px]">
      <CardHeader className="flex gap-3">
        <div className="flex flex-col">
          <p className="text-md font-bold">Welcome to TB Web 3</p>
          <p className="text-small text-default-500">Built with Astro & HeroUI</p>
        </div>
      </CardHeader>
      <CardBody>
        <p className="mb-4">
          This is a starter template featuring:
        </p>
        <ul className="list-disc list-inside space-y-2 mb-4">
          <li>Astro framework</li>
          <li>HeroUI components</li>
          <li>Source Sans 3 font family</li>
          <li>Tailwind CSS</li>
        </ul>
        <Button color="primary" variant="shadow">
          Get Started
        </Button>
      </CardBody>
    </Card>
  );
}
