import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/app/components/layout/Footer";
import Header from "@/app/components/layout/Header";
import QodeProductTemplate from "@/app/components/qode/QodeProductTemplate";
import { QODE_SLUGS, getQodePageConfig } from "@/app/data/qodePages";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return QODE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const config = getQodePageConfig(slug);
  if (!config) return {};

  return {
    title: config.seo.title,
    description: config.seo.description,
  };
}

export default async function QodeProductPage({ params }: PageProps) {
  const { slug } = await params;
  const config = getQodePageConfig(slug);
  if (!config) notFound();

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-white pt-16 lg:pt-[76px]">
        <QodeProductTemplate config={config} />
      </main>
      <Footer />
    </>
  );
}
