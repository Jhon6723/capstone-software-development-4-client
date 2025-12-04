// Este archivo puede estar vacío o contener lógica de layout
export function load({ data }) {
  const user = data?.user || null;
  const userRole = data?.userRole || null;
  const isSellerPending = data?.isSellerPending || false;
  
  return {
    user,
    userRole,
    isSellerPending,
    isSeller: userRole === 'seller' && !isSellerPending
  };
}