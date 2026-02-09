module.exports = {
  // 网站标题
  projectTitle:  process.env.VUE_APP_PROJECT_TITLE  || "WorldMall",
  
  // 默认国家代码
  countryCode: "1", // 美国
  
  // 登录设置
  hideLoginProtocol: false,
  
  // 卖家等级设置
  hideSellerLevel: false,
  
  // 其他配置
  networkBaseUrl: "",
  merchantUrl: "",
  cdnDomain: "",
  
  // 网站部署配置
  deployConfig: {
    // 基础URL路径配置，如果是根路径，保持为 '/'
    baseUrl: '/',
    // 网站API路径配置
    baseApi: '/api',
    // 是否使用mock数据
    useMock: false
  }
} 