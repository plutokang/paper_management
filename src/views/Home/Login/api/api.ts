import { post,get } from '@/api/api'

// 定义登录接口的返回类型
interface LoginResponse {}

// 定义登录参数类型
interface LoginParams {
  username: string;
  password: string;
}

// 登录接口
export const login = async (params: LoginParams) => {
  const response = await post<LoginResponse>('/account/login/', params);
  return response;
}

// 登出接口
export const logout = () => {
  return get('/account/logout/')
}