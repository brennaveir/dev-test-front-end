import { useState } from 'react';
import LoginModal from './LoginModal';
import DeviceSnapshot from './SnapshotImg';
import { snapshotUrl, useDiscovery } from './api';
import type { Device, DeviceColumn } from './types';

/**
 * This is our device discovery screen. It works, and it is bad.
 *
 * Everything the backend returns is on screen somewhere, which is most of the
 * problem. Rip it up.
 */
export default function App() {
	const { devices, refresh } = useDiscovery();
	const [loginTarget, setLoginTarget] = useState<{
		device: Device;
		top: number;
		left: number;
	} | null>(null);

	console.log(devices);

	const columns: DeviceColumn[] = [
		{
			header: 'Actions',
			info: (device) => (
				<button
					className="border border-black rounded-lg bg-gray-500 text-white p-2"
					type="button"
					onClick={(event) => {
						const rect = event.currentTarget.getBoundingClientRect();
						setLoginTarget({ device, top: rect.top, left: rect.right + 8 });
					}}
				>
					Login{' '}
				</button>
			),
		},
		{
			header: 'Snapshot',
			info: (device) => <DeviceSnapshot {...device} />,
		},
		{ header: 'Ip Address', info: (device) => device.ip },
		{ header: 'Nickname', info: (device) => device.nickname },
		{ header: 'Model', info: (device) => device.model ?? 'Unknown' },
		{ header: 'Serial Number', info: (device) => device.serial ?? 'Unknown' },
		{ header: 'Mac Address', info: (device) => device.mac ?? 'Unknown' },
		{ header: 'Firmware', info: (device) => device.firmware ?? 'Unknown' },
		{ header: 'Group', info: (device) => device.group ?? 'Unknown' },
		{ header: 'Type', info: (device) => device.kind ?? 'Unknown' },
		{ header: 'Favorite', info: (device) => device.favorite ?? 'Unknown' },
		{
			header: 'Online',
			info: (device) => (device.online === true ? 'Online' : 'Offline'),
		},
		{
			header: 'lastSeen',
			info: (device) =>
				device.lastSeen
					? new Date(device.lastSeen).toLocaleString()
					: 'Unknown',
		},
		{ header: 'Auth State', info: (device) => device.authState ?? 'Unknown' },
	];

	return (
		<main>
			<h1>Device Manager</h1>
			<button type="button" onClick={refresh}>
				refresh
			</button>
			<table border={1} className="table-auto md:table-fixed m-5">
				<thead className="border border-grey-800">
					<tr>
						{columns.map((column) => (
							<th key={column.header}>{column.header}</th>
						))}
					</tr>
				</thead>
				<tbody>
					{devices.map((device) => (
						<tr key={device.id} className="odd:bg-gray-200 even:bg-gray-300">
							{columns.map((column) => (
								<td key={column.header} className="border border-gray-800 p-5">
									{column.info(device)}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
			{loginTarget ? (
				<LoginModal
					device={loginTarget.device}
					top={loginTarget.top}
					left={loginTarget.left}
					onClose={() => setLoginTarget(null)}
					onDone={refresh}
				/>
			) : null}
		</main>
	);
}
