<template>
  <div class="login-info-content">
    <Globalization style="position: fixed;right: 24px;top: 24px" />
    <div class="bg-content" :style="'background-image: url(' + require('@/assets/new/bg-1.588698b6.jpg') + ')'">
      <div class="txt-content">
        <h1>{{ projectTitle }}</h1>
        <p>{{ $t('创建您的店铺账户') }}</p>
        <div class="security-badges" style="margin-top: 20px; display: flex; align-items: center;">
          <div
            style="background: rgba(255,255,255,0.2); padding: 6px 12px; border-radius: 4px; margin-right: 10px; display: flex; align-items: center;">
            <i class="el-icon-lock" style="color: #fff; margin-right: 5px;"></i>
            <span style="color: #fff; font-size: 12px;">{{ $t('SSL加密') }}</span>
          </div>
          <div
            style="background: rgba(255,255,255,0.2); padding: 6px 12px; border-radius: 4px; display: flex; align-items: center;">
            <i class="el-icon-check" style="color: #fff; margin-right: 5px;"></i>
            <span style="color: #fff; font-size: 12px;">{{ $t('安全注册') }}</span>
          </div>
        </div>
      </div>
      <ul class="circles">
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
      </ul>
    </div>
    <div class="login-content">
      <div class="header-info">
        <h2>{{ projectTitle }}</h2>
        <p>{{ $t('注册新账户') }}</p>
      </div>
      <div class="login-input-content">
        <el-form ref="registerForm" :model="registerForm" autocomplete="on" class="login-form" label-position="left">
          <div class="login-input">
            <el-form-item prop="username">
              <img :src="require('@/assets/images/login/account.png')" alt="" class="input-icon" />
              <el-input :placeholder="$t('请输入邮箱')" maxlength="64" id="username" v-model="registerForm.username"
                ref="username" clearable>
              </el-input>
            </el-form-item>
          </div>
          <div class="login-input password">
            <el-form-item prop="password">
              <img :src="require('@/assets/images/login/password.png')" alt="" class="input-icon" />
              <el-tooltip v-model="capsTooltip" content="Caps lock is On" manual placement="right">
                <PasswordInput ref="password" v-model="registerForm.password" :type="passwordType" autocomplete="on"
                  name="password" :placeholder="$t('请设置密码')" @clear="clearPassword" tabindex="2"
                  @keyup.native="checkCapslock" @blur="capsTooltip = false" @keyup.enter.native="onRegister" />
              </el-tooltip>
            </el-form-item>
          </div>
          <div class="login-input password">
            <el-form-item prop="confirmPassword">
              <img :src="require('@/assets/images/login/password.png')" alt="" class="input-icon" />
              <el-tooltip v-model="capsTooltip" content="Caps lock is On" manual placement="right">
                <PasswordInput ref="confirmPassword" v-model="registerForm.confirmPassword" :type="passwordType"
                  autocomplete="on" name="confirmPassword" :placeholder="$t('请确认密码')" @clear="clearConfirmPassword"
                  tabindex="3" @keyup.native="checkCapslock" @blur="capsTooltip = false"
                  @keyup.enter.native="onRegister" />
              </el-tooltip>
            </el-form-item>
          </div>
          <div class="login-input">
            <el-form-item prop="usercode">
              <img :src="require('@/assets/images/login/account.png')" alt="" class="input-icon" />
              <el-input :placeholder="$t('请输入推荐码')" maxlength="32" v-model="registerForm.usercode" clearable>
              </el-input>
            </el-form-item>
          </div>
          <div
            style="height: 24px;margin-bottom:30px;display: flex;justify-content: space-between;align-items: center;">
            <div style="margin-right: 24px;font-size: 14px" v-if="!setting.hideLoginProtocol">
              <el-checkbox v-model="registerForm.agree" label="1" style="font-size: 12px;color: #999999;">
                {{ $t('我已阅读并同意') }}
              </el-checkbox>
              <span style="color: #1890ff;cursor: pointer" @click="protocolVisible = true">{{ $t('商家规则') }}</span>
              <span style="color: #1890ff;cursor: pointer;margin-left: 5px;" @click="privacyVisible = true">{{
                $t('隐私政策')
              }}</span>
            </div>
            <div></div>
          </div>
          <el-button style="margin: auto" :disabled="!registerForm.agree && !setting.hideLoginProtocol" type="primary"
            class="login-button" :loading="loading" @click.native.prevent="onRegister">
            {{ $t('创建账户') }}
          </el-button>

          <!-- 安全信息展示 -->
          <div class="security-info" style="margin-top: 20px; text-align: center; font-size: 12px; color: #666;">
            <div style="display: flex; justify-content: center; align-items: center; margin-bottom: 10px;">
              <i class="el-icon-lock" style="margin-right: 5px; color: #67c23a;"></i>
              <span>{{ $t('安全连接') }}</span>
            </div>
            <p>{{ $t('我们采用安全的加密技术保护您的信息') }}</p>
          </div>
        </el-form>
        <div class="footer-tips">
          <span>{{ $t('已有账户') }}?</span>
          <span style="color: #1890ff;cursor: pointer" @click="goLogin">{{ $t('登录到您的帐户') }}</span>
        </div>
      </div>
    </div>
    <Vcode :imgs="imgs" :show="isShowVerification" @close="onClose" @success="onSuccess" :sliderText="$t('滑动验证')"
      style="direction: ltr;" :failText="$t('验证未通过')" :successText="$t('验证通过')" />
    <Globalization style="position: fixed;right: 24px;top: 24px" />
    <Customer />
    <Protocol @closeProtocol="closeProtocol" v-if="protocolVisible" />
    <Privacy @closePrivacy="closePrivacy" v-if="privacyVisible" />
  </div>
</template>

<script>
import PasswordInput from "@/components/PasswordInput";
import Vcode from '@/components/Vcode'
import img_1 from '@/assets/images/login/01.png'
import img_2 from '@/assets/images/login/02.png'
import img_3 from '@/assets/images/login/03.png'
import img_4 from '@/assets/images/login/04.png'
import img_5 from '@/assets/images/login/05.png'
import { validEmail } from '@/utils/validate'
import { mapGetters } from "vuex";
import { i18n } from "@/lang";
import country from "@/utils/country";
import Globalization from "@/components/Globalization";
import Customer from "@/components/Customer/index.vue";
import bg from '@/assets/images/login/login-bg.jpg'
import hiveBg from '@/assets/images/login/hive-bg.png'
import justShopBg from '@/assets/images/login/just-shop-bg.png'
import wholesaleBg from '@/assets/images/login/wholesale-bg.jpg'
import Protocol from "@/views/login/protocol.vue";
import Privacy from "@/views/login/privacy.vue";
import { login, login2, userRegister, userRegisterV2 } from '@/api/user'
import { setToken } from '@/utils/auth';

const setting = require("@/settings");

export default {
  name: 'Register',
  components: { Customer, Vcode, Globalization, PasswordInput, Protocol, Privacy },
  computed: {
    ...mapGetters(["currentLanguage"])
  },
  data() {
    const validateUsername = (rule, value, callback) => {
      if (!value || value.trim() === '') {
        callback(new Error(this.$t('请输入邮箱')))
      } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(value)) {
          callback(new Error('请输入正确的邮箱格式'))
        } else {
          callback()
        }
      }
    }

    const validatePassword = (rule, value, callback) => {
      if (!value || value.trim() === '') {
        callback(new Error(this.$t('请设置密码')))
      } else if (value.length < 6) {
        callback(new Error(this.$t('密码不能少于6位')))
      } else {
        callback()
      }
    }
    const validateConfirmPassword = (rule, value, callback) => {
      if (!value || value.trim() === '') {
        callback(new Error(this.$t('请确认密码')))
      } else if (value !== this.registerForm.password) {
        callback(new Error(this.$t('两次输入的密码不相同')))
      } else {
        callback()
      }
    }

    return {
      logo: require('@/assets/images/login/logo.png'),
      setting,
      imgs: [img_1, img_2, img_3, img_4, img_5],
      isShowVerification: false,
      projectTitle: setting.projectTitle || "WorldMall",
      registerForm: {
        username: '', // email
        password: '',
        confirmPassword: '',
        agree: false,
        usercode: '' // 新增：推荐码
      },
      registerRules: {
        username: [{ required: true, trigger: ['blur', 'change'], validator: validateUsername }],
        password: [{ required: true, trigger: ['blur', 'change'], validator: validatePassword }],
        confirmPassword: [{ required: true, trigger: ['blur', 'change'], validator: validateConfirmPassword }],
        usercode: [{ required: true, message: this.$t('请输入推荐码'), trigger: ['blur', 'change'] }]
      },
      protocolVisible: false,
      privacyVisible: false,
      passwordType: 'password',
      capsTooltip: false,
      loading: false,
      loginBg: bg,
      languages: [
        {
          name: 'English',
          value: 'en'
        },
        {
          name: `${'简体中文'}`,
          value: 'zh-CN'
        },
        {
          name: `${'繁體中文'}`,
          value: 'zh-TW'
        }
      ],
    };
  },
  watch: {
    currentLanguage: {
      immediate: true,
      deep: false,
      handler(val) {
        this.changeLang(val)
      }
    }
  },
  created() {
    switch (setting.projectTitle) {
      case "FamilyShop":
        this.loginBg = hiveBg
        break;
      case "JustShop":
        this.loginBg = justShopBg
        break;
      case "Hive":
        this.loginBg = hiveBg
        break;
      case "Wholesale":
        this.loginBg = wholesaleBg
        break;
      default:
        this.loginBg = bg
        break;
    }
  },
  mounted() {
    if (this.registerForm.username === '') {
      this.$refs.username.focus()
    }
  },
  methods: {
    goLogin() {
      this.$router.push('/login');
    },
    closeProtocol() {
      this.protocolVisible = false
    },
    closePrivacy() {
      this.privacyVisible = false
    },
    changeLang(val) {
      let lang = ''
      switch (val) {
        case 'en':
          this.langImg = this.en;
          lang = 'en'
          break;
        case 'ko':
          this.langImg = this.ko;
          lang = 'ko'
          break;
        case 'zh-CN':
          this.langImg = this.zhCN;
          lang = 'cn'
          break;
        case 'zh-TW':
          this.langImg = this.zhTW;
          lang = 'tw'
          break;
      }
      this.languageName = (this.languages.find(item => item.value === val) || { name: 'English' }).name
      i18n.locale = lang;
    },
    onRegister() {
      // 先手动检查所有字段是否为空和格式
      if (!this.registerForm.username || this.registerForm.username.trim() === '') {
        this.$message.warning(this.$t('请输入邮箱'))
        return
      }
      // 检查邮箱格式
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(this.registerForm.username)) {
       this.$message.warning(this.$t('请输入正确的邮箱格式'))
        return
      }
      if (!this.registerForm.password || this.registerForm.password.trim() === '') {
        this.$message.warning(this.$t('请设置密码'))
        return
      }
      if (this.registerForm.password.length < 6) {
       this.$message.warning(this.$t('密码不能少于6位'))
        return
      }
      if (!this.registerForm.confirmPassword || this.registerForm.confirmPassword.trim() === '') {
        this.$message.warning(this.$t('请确认密码'))
        return
      }
      if (this.registerForm.confirmPassword !== this.registerForm.password) {
         this.$message.warning(this.$t('两次输入的密码不相同'))
        return
      }
      if (!this.registerForm.usercode || this.registerForm.usercode.trim() === '') {
        this.$message.warning(this.$t('请输入推荐码'))
        return
      }

      // 检查协议
      if (!this.registerForm.agree && !this.setting.hideLoginProtocol) {
        this.$message.error(this.$t('请先同意商家规则'))
        return
      }

      this.isShowVerification = true
    },
    onSuccess(msg) {
      this.handleRegister()
    },
    onClose() {
      this.isShowVerification = false
    },
    clearPassword(value) {
      this.registerForm.password = value
    },
    clearConfirmPassword(value) {
      this.registerForm.confirmPassword = value
    },
    checkCapslock(e) {
      const { key } = e
      this.capsTooltip = key && key.length === 1 && (key >= 'A' && key <= 'Z')
    },
    handleRegister() {
      const t = this
      this.isShowVerification = false
      if (this.loading) {
        return
      }
      if (this.registerForm.username === '') {
        this.$message.error(this.$t('请输入邮箱'))
        return
      }
      this.$refs.registerForm.validate(valid => {
        if (valid) {
          t.loading = true
          // 准备注册参数 - 使用新接口格式
          const usercode = 'user_' + Math.random().toString(36).substring(2, 8)
          const params = {
            type: 2,
            username: t.registerForm.username,
            password: t.registerForm.password,
            re_password: t.registerForm.confirmPassword, // 使用用户输入的确认密码
            lang: 'cn',
            tz: 'Asia/Shanghai',
            name: usercode,
            sellerName: usercode + '_shop',
            idname: 'ID Card',
            idnumber: '000000000000',
            nationality: 1,
            country: 1,
            sellerAddress: 'Default Address',
            usercode: t.registerForm.usercode
          }

          console.log('注册请求参数:', params)

          // 清除任何可能之前的错误
          t.$message.closeAll()

          // 使用新的注册API - GET方法
          userRegisterV2(params).then(response => {
            console.log('注册API响应:', response)
            if (response && response.code === '0') {  // 注意：code可能是字符串
              t.$message.success(t.$t('账户创建成功'))

              // 注册接口直接返回token，直接使用它登录
              if (response.data && response.data.token) {
                // 设置token并重定向到首页
                setToken(response.data.token)
                t.$message({
                  message: t.$t('注册成功，即将进入系统'),
                  type: 'success'
                })
                t.loading = false

                // 延迟重定向，给用户一些视觉反馈时间
                setTimeout(() => {
                  t.$router.push('/')
                }, 1000)
              } else {
                // 如果没有token，则尝试登录
                t.$message.success(t.$t('注册成功，正在为您登录'))

                // 准备登录参数 - 使用相同的账号密码
                const loginParams = {
                  username: params.username,
                  password: params.password,
                  tz: 'Asia/Shanghai',
                  lang: 'cn'
                }

                console.log('登录请求参数:', loginParams)

                // 使用login2 API - GET方法
                login2(loginParams).then(loginRes => {
                  console.log('登录成功响应:', loginRes)
                  if (loginRes && loginRes.data && loginRes.data.token) {
                    setToken(loginRes.data.token)
                    t.$router.push('/')
                  } else {
                    console.warn('登录成功但没有返回token')
                    t.$router.push('/login')
                  }
                  t.loading = false
                }).catch(loginErr => {
                  console.error('登录失败:', loginErr)
                  t.loading = false
                  t.$message.warning(t.$t('注册成功，但自动登录失败，请手动登录'))
                  setTimeout(() => {
                    t.$router.push('/login')
                  }, 1500)
                })
              }
            } else {
              t.loading = false
              const errorMsg = (response && response.msg) ? response.msg : t.$t('注册失败，请稍后重试')
              t.$message.error(errorMsg)
              console.error('注册失败:', response)
            }
          }).catch(error => {
            t.loading = false
            console.error('注册API错误:', error)
            t.$message.error(error.message || error.msg || t.$t('注册失败，请稍后重试'))
          })
        } else {
          console.log('表单验证失败')
          return false
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.login-info-content {
  ::v-deep {
    .el-input__inner {
      height: 56px;
      line-height: 56px;
      padding-left: 65px;
      color: #000;
      font-size: 14px;
    }

    .el-checkbox__input.is-checked+.el-checkbox__label {
      color: #999;
    }
  }

  display: flex;
  height: 100vh;
  width: 100%;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;

  .bg-content {
    position: relative;
    width: 50%;
    height: 100%;
    display: flex;
    align-items: center;
    z-index: 2;
    background-size: cover;
    background-position: center;

    .txt-content {
      padding-left: 44px;
      z-index: 2;

      h1 {
        font-size: 40px;
        // font-family: avenir, helvetica neue, Arial, sans-serif;
        color: #fff;
        font-weight: 700;
      }

      p {
        font-weight: 400;
        color: #fff;
        line-height: 28px;
        font-size: 14px;
        // font-family: avenir, helvetica neue, Arial, sans-serif;
      }
    }
  }

  .circles {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    z-index: 1;

    li {
      position: absolute;
      display: block;
      list-style: none;
      width: 20px;
      height: 20px;
      background: rgba(255, 255, 255, 0.2);
      animation: animate 25s linear infinite;
      bottom: -150px;
    }

    li:nth-child(1) {
      left: 25%;
      width: 80px;
      height: 80px;
      animation-delay: 0s;
    }

    li:nth-child(2) {
      left: 10%;
      width: 20px;
      height: 20px;
      animation-delay: 2s;
      animation-duration: 12s;
    }

    li:nth-child(3) {
      left: 70%;
      width: 20px;
      height: 20px;
      animation-delay: 4s;
    }

    li:nth-child(4) {
      left: 40%;
      width: 60px;
      height: 60px;
      animation-delay: 0s;
      animation-duration: 18s;
    }

    li:nth-child(5) {
      left: 65%;
      width: 20px;
      height: 20px;
      animation-delay: 0s;
    }

    li:nth-child(6) {
      left: 75%;
      width: 110px;
      height: 110px;
      animation-delay: 3s;
    }

    li:nth-child(7) {
      left: 35%;
      width: 150px;
      height: 150px;
      animation-delay: 7s;
    }

    li:nth-child(8) {
      left: 50%;
      width: 25px;
      height: 25px;
      animation-delay: 15s;
      animation-duration: 45s;
    }

    li:nth-child(9) {
      left: 20%;
      width: 15px;
      height: 15px;
      animation-delay: 2s;
      animation-duration: 35s;
    }

    li:nth-child(10) {
      left: 85%;
      width: 150px;
      height: 150px;
      animation-delay: 0s;
      animation-duration: 11s;
    }
  }

  @keyframes animate {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
      border-radius: 0;
    }

    100% {
      transform: translateY(-1000px) rotate(720deg);
      opacity: 0;
      border-radius: 50%;
    }
  }

  .login-content {
    width: 50%;
    height: 100%;
    padding: 120px 60px 0;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;

    .header-info {
      margin-bottom: 30px;
      font-family: Avenir-Heavy;

      h2 {
        font-size: 34px;
        margin-bottom: 25px;
        text-align: center;
        font-weight: bold;
      }

      p {
        margin-bottom: 20px;
        text-align: center;
        color: rgba(134, 144, 156, 1.0);
        font-size: 18px;
      }
    }

    .input-btn {
      background: none;
      border: none;
      outline: none;
      padding: 0;

      ::v-deep {
        i {
          font-size: 22px;
          color: #dcdfe6;
        }
      }
    }

    .type-content {
      display: flex;
      justify-content: center;
      margin-bottom: 30px;

      .item {
        font-size: 14px;
        padding: 12px 28px;
        color: #333;
        border-radius: 4px;
        background: #f4f8fb;
        cursor: pointer;

        &.active {
          background: #EFF6FF;
          color: #2468f2;
        }

        &:first-child {
          margin-right: 15px;
        }
      }
    }

    .svg-container {
      padding: 6px 5px 6px 15px;
      color: #889aa4;
      vertical-align: middle;
      width: 30px;
      display: inline-block;
    }

    .login-form {
      position: relative;
      width: 100%;
      max-width: 100%;
      overflow: hidden;
    }

    .login-input {
      width: 100%;
      margin-bottom: 20px;
      position: relative;

      .input-icon {
        position: absolute;
        left: 20px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 2;
        width: 22px;
      }
    }

    .login-input-content {
      width: 400px;
    }

    .phone-input {
      width: calc(100% - 60px);
    }

    .input-dropdown {
      background: #fff;
      width: 50px;
      text-align: center;
      font-size: 14px;
      display: inline-block;
      margin-right: 10px;
    }

    .login-button {
      border: 0;
      height: 50px;
      width: 100%;
      margin-top: 30px;
      background-color: #2468f2;
      font-size: 16px;
      border-radius: 4px;
    }

    .footer-tips {
      margin-top: 30px;
      font-size: 14px;
      color: #666;
      text-align: center;
    }
  }
}

@media screen and (max-width: 1400px) {
  .login-info-content {
    .login-content {
      padding: 80px 60px 0;

      .header-info {
        h2 {
          font-size: 30px;
          margin-bottom: 15px;
        }
      }

      .login-input-content {
        width: 350px;
      }
    }
  }
}

@media screen and (max-width: 950px) {
  .login-info-content {
    .bg-content {
      display: none;
    }

    .login-content {
      width: 100%;
    }
  }
}
</style>