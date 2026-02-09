<template>
  <el-dialog
      :visible.sync="isShow"
      width="50%"
      :show-close="true"
      @close="closeProtocol"
      :before-close="closeProtocol"
  >
    <div slot="title" class="header-title">{{ $t('隐私政策') }}</div>
    <div style="font-size: 14px;color: #666;">
      <h3>{{ $t('我们如何收集和使用您的信息') }}</h3>
      <p>{{ $t('我们只收集您在注册和使用我们服务过程中主动提供的信息，如电子邮件地址、密码等。这些信息用于账户创建、身份验证和提供服务。') }}</p>
      
      <h3>{{ $t('信息安全') }}</h3>
      <p>{{ $t('我们采用加密技术保护您的个人信息。我们使用SSL协议加密传输数据，确保您的信息在传输过程中不被未授权访问。') }}</p>
      
      <h3>{{ $t('Cookies的使用') }}</h3>
      <p>{{ $t('我们使用Cookies来改善您的浏览体验，记住您的登录状态，并提供个性化服务。您可以通过浏览器设置控制Cookies。') }}</p>
      
      <h3>{{ $t('第三方服务') }}</h3>
      <p>{{ $t('我们的服务可能包含第三方链接。这些第三方有自己的隐私政策，我们对其内容和实践不负责任。') }}</p>
      
      <h3>{{ $t('隐私政策更新') }}</h3>
      <p>{{ $t('我们可能会不时更新本隐私政策。更新后的政策将在网站上公布，重大变更我们会通知您。') }}</p>
      
      <h3>{{ $t('联系我们') }}</h3>
      <p>{{ $t('如果您对我们的隐私政策有任何疑问，请通过客户服务联系我们。') }}</p>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: "Privacy",
  data() {
    return {
      isShow: true
    }
  },
  methods: {
    closeProtocol() {
      this.$emit('closePrivacy')
    }
  }
}
</script>

<style lang="scss" scoped>
.header-title {
  text-align: center;
  font-weight: bold;
  font-size: 20px;
}
</style> 
 