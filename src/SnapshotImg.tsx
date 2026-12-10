import { snapshotUrl } from './api';
import type { Device } from './types';

export default function DeviceSnapshot(device: Device) {
	if (!device.snapshot) {
		return <span className="w-40! h-20!">No Snapshot Available</span>;
	}

	return (
		<img
			src={snapshotUrl(device.id)}
			alt={`Snapshot of ${device.ip}`}
			className="w-40 h-20"
		/>
	);
}
