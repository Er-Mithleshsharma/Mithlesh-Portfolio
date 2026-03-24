import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { SingleProduct } from "@/components/Product";
import { Products } from "@/components/Products";
import { products } from "@/constants/products";
import { Product } from "@/types/products";
import { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = params.slug;
  const product = products.find((p) => p.slug === slug) as Product | undefined;
  if (product) {
    return {
      title: `${product.title} — Project by Mithlesh Sharma`,
      description: product.description,
      alternates: { canonical: `/projects/${slug}` },
      openGraph: {
        title: `${product.title} — Built by Mithlesh Sharma`,
        description: product.description,
        type: "article",
      },
    };
  } else {
    return {
      title: "Projects",
      description:
        "Explore projects built by Mithlesh Sharma using React, Node.js, AWS, and more.",
    };
  }
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default function SingleProjectPage({
  params,
}: {
  params: { slug: string };
}) {
  const slug = params.slug;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    redirect("/projects");
  }
  return (
    <Container>
      <SingleProduct product={product} />
    </Container>
  );
}
