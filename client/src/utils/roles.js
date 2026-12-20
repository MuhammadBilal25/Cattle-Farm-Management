export const MANAGEMENT_ROLES = ['Admin', 'Manager'];
export const INVENTORY_EDIT_ROLES = ['Admin', 'Manager', 'Worker'];
export const FINANCE_ROLES = ['Admin', 'Manager', 'Accountant'];

export const hasRole = (roles) => roles.includes(JSON.parse(localStorage.getItem('user'))?.role);
