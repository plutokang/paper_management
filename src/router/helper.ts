import type { RouteRecordRaw } from 'vue-router';

export const nestedToFlatten = (routers: RouteRecordRaw[]): RouteRecordRaw[] => {
	const result: RouteRecordRaw[] = [];
	const stack: { route: RouteRecordRaw; parentPath: string }[] = routers.map(route => ({ route, parentPath: '' }));

	while (stack.length > 0) {
		const { route, parentPath } = stack.pop()!;
		const fullPath = parentPath + route.path;

		const { children, ...flattenedRoute } = route;
		result.push({ ...flattenedRoute, path: fullPath, children: [] });

		if (route.children) {
			for (let i = route.children.length - 1; i >= 0; i--) {
				stack.push({ route: route.children[i], parentPath: fullPath + '/' });
			}
		}
	}
	return result.sort((a, b) => (a.meta?.order as string).localeCompare(b.meta?.order as string));
};

export const flattenToNested = (routes: RouteRecordRaw[]): RouteRecordRaw[] => {
	return routes
		.map(route => {
			if (route.children && route.children.length > 0) {
				const groupedRoutes: { [key: string]: any } = {};
				route.children.forEach(child => {
					const basePath = child.path.split('/')[0];

					if (!groupedRoutes[basePath]) {
						groupedRoutes[basePath] = { ...child, children: [] };
					} else {
						groupedRoutes[basePath].children!.push({
							...child,
							path: child.path.split('/').slice(1).join('/'),
						});
					}
				});
				route.children = Object.values(groupedRoutes).map(group => {
					group = flattenToNested([group])[0];
					return group;
				});
			}

			route.path = route.path.replace(/^\//, '');

			return route;
		})
		.sort((a, b) => (a.meta?.order as string).localeCompare(b.meta?.order as string));
};
