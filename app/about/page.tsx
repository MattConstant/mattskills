import Navbar from "@/app/components/nav/navbar";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h1 className="text-4xl font-bold text-gray-900">About this site</h1>
      </section>
      <section>
        <h3 className="text-2xl text-gray-900 max-w-7xl mx-auto px-6 py-16">
          This is a personal site where I practice my skills. It's a basic
          playground for building Docker images, testing functions and API
          calls, setting up CI/CD pipelines, building security and scanning
          tools, and trying out software development principles. The goal is to
          become a better coder. The UI is going to be crappy, and that's fine.
          I'm not here to show off design skills, since AI can handle that these
          days. I'm building this site without AI tools. Here is a picture of a
          cat.
        </h3>
        <Image
          src="/car.jpg"
          alt="cat"
          width={781}
          height={393}
          className="mx-auto h-auto w-full max-w-md"
        />

      </section>
    </main>
  );
}
