import { Center } from '@/components/everyLayout';
import Image from "next/image";
import styled from 'styled-components';

const Figure = styled.figure`
  position: relative;
  height: 90vh;
  width: 90vw;
`;

export default function ImageSegment({ img }: { img: CustomImage }) {
  return (
    <Center intrinsic max="none">
      <Figure>
        <Image
          className="next-img"
          src={img.src}
          placeholder="blur"
          blurDataURL={img.blurDataUrl}
          alt={img.alt}
          fill
          sizes="100vw"
          style={{
            objectFit: "contain"
          }} />
      </Figure>
    </Center>
  );
}
