import { cloneDeep } from 'lodash-es';
import { dynamicRouters } from '@/router';

export const getPermissionList = () => {
	return cloneDeep(dynamicRouters);
};
