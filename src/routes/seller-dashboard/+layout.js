import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').LayoutLoad} */
export async function load({ parent }) {
  const parentData = await parent();
  
  if (!parentData.userRole || !parentData.isSeller) {
    throw redirect(307, '/');
  }

  return {};
}