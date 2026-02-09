import { defineStore } from 'pinia';

export const useUserStore = defineStore({
	id: 'user',
	state: () => ({
		info: undefined as any,
		token: undefined as string | undefined,
		currentRole: undefined as any,
		roleList: [] as any[],
		currentSpace: undefined as any,
		spaceList: [] as any[],
		remember: false as boolean,
		pvcLink: undefined as string | undefined,
	}),
	// 其他代码要用state中定义的数据时，调用下面这些get
	getters: {
		getInfo(): any {
			return this.info;
		},
		getToken(): string | undefined {
			return this.token;
		},
		getCurrentRole(): any {
			return this.currentRole;
		},
		getRoleList(): any[] {
			return this.roleList;
		},
		getCurrentSpace(): any {
			return this.currentSpace;
		},
		getSpaceList(): any[] {
			return this.spaceList;
		},
		getRemember(): boolean {
			return this.remember;
		},
		getPvcLink(): string | undefined {
			return this.pvcLink;
		},
	},
	// 动态更新state中定义的内容，如在vscode搜索中搜setCurrentSpace就能发现currentSpace到底是哪儿来的
	actions: {
		setInfo(info: any) {
			this.info = info;
		},
		setCurrentRole(role: any) {
			this.currentRole = role;
		},
		setRoleList(roles: any[]) {
			this.roleList = roles;
		},
		setCurrentSpace(space: any) {
			this.currentSpace = space;
		},
		setSpaceList(spaces: any[]) {
			this.spaceList = spaces;
		},
		setToken(token: string | undefined) {
			this.token = token;
		},
		setRemember(remember: boolean) {
			this.remember = remember;
		},
		setPvcLink(pvcLink: string | undefined) {
			this.pvcLink = pvcLink;
		},
		clearAll() {
			this.info = undefined;
			this.token = undefined;
			this.currentRole = undefined;
			this.roleList = [];
			this.currentSpace = undefined;
			this.spaceList = [];
			this.remember = false;
		},
	},
	persist: true,
});
