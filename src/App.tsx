import { HeartMinus, HeartPlus, RefreshCwIcon } from 'lucide-react';
import { useState } from 'react';
import LoginModal from './LoginModal';
import DeviceSnapshot from './SnapshotImg';
import { useDiscovery } from './api';
import type { Device, DeviceColumn } from './types';

/**
 * This is our device discovery screen. It works, and it is bad.
 *
 * Everything the backend returns is on screen somewhere, which is most of the
 * problem. Rip it up.
 */
export default function App() {
	const { devices, refresh, loading } = useDiscovery();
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
					className={`border border-black rounded-lg  p-2 ${device.authState === 'ok' ? 'text-gray-500 bg-gray-900 cursor-not-allowed' : 'bg-gray-500 text-white'}`}
					type="button"
					disabled={device.authState === 'ok'}
					onClick={(event) => {
						const rect = event.currentTarget.getBoundingClientRect();
						setLoginTarget({ device, top: rect.top, left: rect.right + 8 });
					}}
				>
					Login
				</button>
			),
		},
		{
			header: 'Snapshot',
			info: (device) => <DeviceSnapshot {...device} />,
		},
		{ header: 'Ip Address', info: (device) => device.ip },
		{ header: 'Nickname', info: (device) => device.nickname ?? 'None' },
		{ header: 'Model', info: (device) => device.model ?? 'Unknown' },
		{ header: 'Serial Number', info: (device) => device.serial ?? 'Unknown' },
		{ header: 'Mac Address', info: (device) => device.mac ?? 'Unknown' },
		{ header: 'Firmware', info: (device) => device.firmware ?? 'Unknown' },
		{ header: 'Group', info: (device) => device.group ?? 'Unknown' },
		{ header: 'Type', info: (device) => device.kind ?? 'Unknown' },
		{
			header: 'Favorite',
			info: (device) => (
				<button type="button">
					{device.favorite === false ? <HeartPlus /> : <HeartMinus />}
				</button>
			),
		},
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
		{
			header: 'Auth State',
			info: (device) =>
				device.authState
					? device.authState === 'ok'
						? 'Unlocked'
						: 'Locked'
					: 'Unknown',
		},
	];

	return (
		<main>
			<div className="p-2 m-2 flex justify-between">
				<h1 className="text-4xl">Device Manager</h1>
				<button
					type="button"
					onClick={refresh}
					disabled={loading}
					className={`border border-black rounded-lg ${loading ? 'bg-green-900 text-gray' : 'bg-green-500 p-2'}`}
				>
					<span className="flex ">
						{loading ? 'Refreshing…' : 'Refresh'}
						<RefreshCwIcon className={loading ? 'animate-spin' : ''} />
					</span>
				</button>
			</div>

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
