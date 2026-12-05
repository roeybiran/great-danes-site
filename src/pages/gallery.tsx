import BackToTop from '../components/BackToTop';
import DefaultMeta from '../components/DefaultMeta';
import useStagger from '../hooks/useStagger';
import { Center, Grid, Stack } from '@/components/everyLayout';
import fetchAllItems from '../lib/fetchAllItems';
import { InferGetStaticPropsType } from 'next';
import Image from "next/image";
import Link from 'next/link';
import { useRef } from 'react';
import styled from 'styled-components';

export default function Gallery(
	props: InferGetStaticPropsType<typeof getStaticProps>
) {
	const { products } = props;
	const wrapperRef = useRef(null);
	useStagger(wrapperRef, false);

	return (
        <>
            <DefaultMeta pageTitle="Gallery" />
            <Wrapper ref={wrapperRef}>
				<Center max="none" gutters="var(--s0)">
					<Stack space="var(--s3)">
						<h1 className="txt-l fade-slide-up">Gallery</h1>
						<Grid className="grid" data-stagger>
							{products.map(
								({ name, slug, designerName, designerSlug, thumb }) => (
									<div key={slug}>
										<Link href={`${designerSlug}#works`}>

                                            <Image
                                                src={thumb.src}
                                                width={72}
                                                height={72}
                                                blurDataURL={thumb.blurDataUrl}
                                                alt={`${name}, by ${designerName}`}
                                                placeholder="blur"
                                                style={{
                                                    maxWidth: "100%",
                                                    height: "auto",
                                                    objectFit: "contain"
                                                }} />

                                        </Link>
									</div>
								)
							)}
						</Grid>
						<BackToTop />
					</Stack>
				</Center>
			</Wrapper>
        </>
    );
}

export async function getStaticProps() {
	const products = (await fetchAllItems())
		.map((designer) =>
			designer.products.map((product) => ({
				...product,
				designerName: designer.name,
				designerSlug: designer.slug,
			}))
		)
		.reduce((prev, curr) => prev.concat(curr));
	return {
		props: { products },
	};
}

const Wrapper = styled.main`
	.grid {
		justify-items: center;
		row-gap: var(--s5);
	}
`;
