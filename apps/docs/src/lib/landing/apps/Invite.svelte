<script lang="ts">
	// An invite: an email checked as it is typed, a role, and a toast with an undo.
	import { Button, Select, TextField, useToast } from '@sveltier/ui';
	import { ROLES } from './data.js';

	const toast = useToast();
	let email = $state('');
	let role = $state<string | null>('editor');

	function invite(event: SubmitEvent) {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		if (!form.checkValidity()) return;
		toast.show(`Invite sent to ${email}`, {
			color: 'success',
			action: { label: 'Undo', onclick: () => toast.show('Invite withdrawn') }
		});
		email = '';
	}
</script>

<form class="app-form" onsubmit={invite}>
	<TextField
		label="Email"
		name="email"
		type="email"
		placeholder="name@company.com"
		autocomplete="off"
		required
		bind:value={email}
	/>
	<Select label="Role" name="role" options={ROLES} bind:value={role} />
	<Button type="submit" block>Send invite</Button>
</form>
