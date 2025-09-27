/**
 * 大模型开放平台信息集合
 * 字段说明：
 * - platformName: 平台名称
 * - homePage: 首页（门户页）
 * - pricingPage: 价格页（展示价格的页面）
 * - consolePage: 控制台（查看使用情况的页面）
 * - modelListPage: 模型列表（展示平台提供全部模型列表的页面）
 * - baseURL: BaseURL（兼容 OpenAPI 接口的 BaseURL 的地址）
 * - docsPage: 文档（文档站点首页）
 * - apiKeyPage: API-key（调用接口密钥管理页面）
 * - otherPages: 其他页面（无法分类也很重要的页面）
 */
export default const llmPlatforms = [
  {
    platformName: "智谱AI开放平台",
    homePage: "https://open.bigmodel.cn/",
    pricingPage: "https://open.bigmodel.cn/pricing",
    consolePage: "https://open.bigmodel.cn/console/overview",
    modelListPage: "https://open.bigmodel.cn/console/modelcenter/square",
    baseURL: "https://open.bigmodel.cn/api/paas/",
    docsPage: "https://docs.bigmodel.cn/cn/guide/start/introduction",
    apiKeyPage: "https://open.bigmodel.cn/usercenter/proj-mgmt/apikeys",
    otherPages: ""
  },
  {
    platformName: "DeepSeek 开放平台",
    homePage: "https://platform.deepseek.com/",
    pricingPage: "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/",
    consolePage: "https://platform.deepseek.com/usage",
    modelListPage: "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/",
    baseURL: "https://api.deepseek.com",
    docsPage: "https://api-docs.deepseek.com/zh-cn/",
    apiKeyPage: "https://platform.deepseek.com/api_keys",
    otherPages: ""
  },
  {
    platformName: "SiliconCloud",
    homePage: "https://www.siliconflow.cn/",
    pricingPage: "https://www.siliconflow.cn/pricing",
    consolePage: "https://cloud.siliconflow.cn/me/bills",
    modelListPage: "https://cloud.siliconflow.cn/me/models",
    baseURL: "https://api.siliconflow.cn/",
    docsPage: "https://docs.siliconflow.cn/cn/api-reference/chat-completions/chat-completions",
    apiKeyPage: "https://cloud.siliconflow.cn/me/account/ak",
    otherPages: ""
  },
  {
    platformName: "大模型服务平台百炼控制台",
    homePage: "https://bailian.console.aliyun.com",
    pricingPage: "https://help.aliyun.com/zh/model-studio/models",
    consolePage: "未知",
    modelListPage: "https://bailian.console.aliyun.com/?tab=model#/model-market",
    baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    docsPage: "https://bailian.console.aliyun.com/?tab=doc#/doc",
    apiKeyPage: "https://bailian.console.aliyun.com/?tab=model#/api-key",
    otherPages: ""
  },
  {
    platformName: "百度智能云",
    homePage: "https://console.bce.baidu.com/qianfan/overview",
    pricingPage: "https://cloud.baidu.com/doc/WENXINWORKSHOP/s/Qm9cw2s7m?",
    consolePage: "https://console.bce.baidu.com/qianfan/ais/console/usageConsole/application",
    modelListPage: "https://console.bce.baidu.com/qianfan/modelcenter/model/buildIn/list",
    baseURL: "https://qianfan.baidubce.com/v2",
    docsPage: "https://cloud.baidu.com/doc/WENXINWORKSHOP/index.html",
    apiKeyPage: "https://console.bce.baidu.com/qianfan/ais/console/apiKey",
    otherPages: ""
  },
  {
    platformName: "Moonshot AI 开放平台",
    homePage: "https://platform.moonshot.cn/docs/introduction",
    pricingPage: "https://platform.moonshot.cn/docs/pricing/chat#%E4%BA%A7%E5%93%81%E5%AE%9A%E4%BB%B7",
    consolePage: "https://platform.moonshot.cn/console/account",
    modelListPage: "https://platform.moonshot.cn/docs/pricing/chat",
    baseURL: "https://api.moonshot.cn/v1",
    docsPage: "https://platform.moonshot.cn/docs/introduction",
    apiKeyPage: "https://platform.moonshot.cn/console/api-keys",
    otherPages: ""
  },
  {
    platformName: "魔搭社区",
    homePage: "https://modelscope.cn/",
    pricingPage: "未知",
    consolePage: "未知",
    modelListPage: "https://modelscope.cn/models",
    baseURL: "https://api-inference.modelscope.cn/v1/",
    docsPage: "https://modelscope.cn/docs/home",
    apiKeyPage: "https://modelscope.cn/my/myaccesstoken",
    otherPages: "https://modelscope.cn/docs/model-service/API-Inference/intro"
  },
  {
    platformName: "Gitee 模力方舟",
    homePage: "https://ai.gitee.com/",
    pricingPage: "不适用",
    consolePage: "https://ai.gitee.com/dashboard/statistics/usage-statistics",
    modelListPage: "https://ai.gitee.com/models",
    baseURL: "https://ai.gitee.com",
    docsPage: "https://ai.gitee.com/docs/",
    apiKeyPage: "https://ai.gitee.com/dashboard/settings/tokens",
    otherPages: "https://ai.gitee.com/dashboard/billing/overview"
  }
];
