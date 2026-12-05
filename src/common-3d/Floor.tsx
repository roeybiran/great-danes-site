import type { ThreeElements } from '@react-three/fiber';
import { useControls } from 'leva';
import { DEFAULTS } from '../constants';

const Floor = (props: ThreeElements['mesh']) => {
	const levaProps = useControls('floor', {
		color: DEFAULTS.floorColor,
	});
	return (
		<mesh {...props} rotation={[-Math.PI / 2, 0, 0]} scale={1} receiveShadow>
			<planeGeometry attach="geometry" args={[1000, 1000]} />
			<meshPhongMaterial
				attach="material"
				color={levaProps.color}
				depthWrite={false}
			/>
		</mesh>
	);
};

export default Floor;
