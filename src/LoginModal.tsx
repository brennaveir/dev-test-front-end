import { useState } from 'react';
import { authenticate } from './api';
import type { Device } from './types';

/**
 * Works. Looks like this.
 */
export default function LoginModal({
	device,
	top,
	left,
	onClose,
	onDone,
}: {
	device: Device;
	top: number;
	left: number;
	onClose: () => void;
	onDone: () => void;
}) {
	const [username, setUsername] = useState('admin');
	const [password, setPassword] = useState('admin');
	const [busy, setBusy] = useState(false);
	const [failed, setFailed] = useState(false);

	async function submit() {
		setBusy(true);
		const ok = await authenticate(device.id, username, password);
		setBusy(false);
		if (ok) {
			onDone();
			onClose();
			return;
		}
		setFailed(true);
	}

	return (
		<div
			className="fixed inset-0 z-50"
			onClick={onClose}
			onKeyDown={(event) => event.stopPropagation()}
		>
			<div
				className="rounded-lg border border-gray-900 bg-white p-5"
				style={{
					position: 'fixed',
					top,
					left,
				}}
				onClick={(event) => event.stopPropagation()}
				onKeyDown={(event) => event.stopPropagation()}
			>
				<div>
					<button
						type="button"
						onClick={onClose}
						className="text-bold absolute right-2 top-2 hover:scale-110"
					>
						X
					</button>
				</div>
				<div>Log in to {device.ip}</div>
				<div>
					<input
						className={`border rounded-md m-2 ${failed ? 'border-red-500' : 'border-black'}`}
						value={username}
						onChange={(e) => setUsername(e.target.value)}
						placeholder="username"
					/>
				</div>
				<div>
					<input
						className={`border rounded-md m-2 ${failed ? 'border-red-500' : 'border-black'}`}
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder="password"
					/>
				</div>
				{failed ? (
					<div className="text-red-700">
						Incorrect credentials. Please try again.
					</div>
				) : null}
				<div className="flex justify-end">
					<button
						type="button"
						onClick={onClose}
						className="border border-black bg-gray-500 text-white rounded-lg p-1 m-1 hover:scale-110"
					>
						Cancel
					</button>
					<button
						type="button"
						onClick={() => void submit()}
						disabled={busy}
						className="border border-black bg-gray-500 text-white rounded-lg p-1 m-1 hover:scale-110"
					>
						{busy ? 'Logging in...' : 'Login'}
					</button>
				</div>
			</div>
		</div>
	);
}
