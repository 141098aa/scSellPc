<template>
  <div class="login-info-content">
    <Globalization style="position: fixed;right: 24px;top: 24px" />
    <div class="bg-content" :style="'background-image: url(' + require('@/assets/new/bg-1.588698b6.jpg') + ')'">
      <div class="txt-content">
        <h1>{{ projectTitle }}</h1>
        <p>{{ $t('安全管理您的店铺') }}</p>
        <div class="security-badges" style="margin-top: 20px; display: flex; align-items: center;">
          <div
            style="background: rgba(255,255,255,0.2); padding: 6px 12px; border-radius: 4px; margin-right: 10px; display: flex; align-items: center;">
            <i class="el-icon-lock" style="color: #fff; margin-right: 5px;"></i>
            <span style="color: #fff; font-size: 12px;">{{ $t('SSL加密') }}</span>
          </div>
          <div
            style="background: rgba(255,255,255,0.2); padding: 6px 12px; border-radius: 4px; display: flex; align-items: center;">
            <i class="el-icon-check" style="color: #fff; margin-right: 5px;"></i>
            <span style="color: #fff; font-size: 12px;">{{ $t('安全登录') }}</span>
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
        <p>{{ $t('登录到您的帐户') }}</p>
      </div>
      <div class="login-input-content">
        <el-form ref="loginForm" :model="loginForm" autocomplete="on" class="login-form" label-position="left">
          <div class="login-input">
            <el-form-item prop="username">
              <img :src="require('@/assets/images/login/account.png')" alt="" class="input-icon" />
              <el-input :placeholder="$t('请输入邮箱')" maxlength="64" id="username" v-model="loginForm.username"
                ref="username" clearable>
              </el-input>
            </el-form-item>
          </div>
          <div class="login-input password">
            <el-form-item prop="password">
              <img :src="require('@/assets/images/login/password.png')" alt="" class="input-icon" />
              <el-tooltip v-model="capsTooltip" content="Caps lock is On" manual placement="right">
                <PasswordInput ref="password" v-model="loginForm.password" :type="passwordType" autocomplete="on"
                  name="password" :placeholder="$t('请输入你的密码')" @clear="clearPassword" tabindex="2"
                  @keyup.native="checkCapslock" @blur="capsTooltip = false" @keyup.enter.native="onLogin" />
              </el-tooltip>
            </el-form-item>
          </div>
          <div
            style="height: 24px;margin-bottom:30px;display: flex;justify-content: space-between;align-items: center;">
            <div style="margin-right: 24px;font-size: 14px" v-if="!setting.hideLoginProtocol">
              <!--      用户协议、服务条款、商家规则          -->
              <el-checkbox v-model="loginForm.agree" label="1" style="font-size: 12px;color: #999999;">
                {{ $t('我已阅读并同意') }}
              </el-checkbox>
              <span style="color: #1890ff;cursor: pointer" @click="protocolVisible = true">{{ $t('商家规则') }}</span>
              <span style="color: #1890ff;cursor: pointer;margin-left: 5px;" @click="privacyVisible = true">{{
                $t('隐私政策')
                }}</span>
            </div>
            <div></div>
            <el-popover trigger="click" :content="$t('忘记密码？请联系客服。')">
              <el-button slot="reference" type="text">{{ $t('忘记密码') }}</el-button>
            </el-popover>
          </div>
          <el-button style="margin: auto" :disabled="!loginForm.agree && !setting.hideLoginProtocol" type="primary"
            class="login-button" :loading="loading" @click.native.prevent="onLogin">
            {{ $t('登录到您的帐户') }}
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
          <span>{{ $t('还没有账户?') }}</span>
          <el-button type="text" style="color: #1890ff;padding: 0;margin-left: 5px;" @click="goRegister">{{ $t('注册账户')
          }}</el-button>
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
import SocialSign from './components/SocialSignin'
import { login2, loginFree } from "@/api/user";
import { setToken } from '@/utils/auth'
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

const setting = require("@/settings");

export default {
  name: 'Login',
  components: { Customer, SocialSign, Vcode, Globalization, PasswordInput, Protocol, Privacy },
  computed: {
    ...mapGetters(["currentLanguage"]),
    countryName() {
    return this.$t("请选择国家")
  }
  },
  data() {
    const validateUsername = (rule, value, callback) => {
      if (!validEmail(value)) {
        callback(new Error('Please enter the correct email'))
      } else {
        callback()
      }
    }

    const validatePassword = (rule, value, callback) => {
      if (value.length < 6) {
        callback(new Error('The password can not be less than 6 digits'))
      } else {
        callback()
      }
    }
    return {
      logo: require('@/assets/images/login/logo.png'),
      setting,
      imgs: [img_1, img_2, img_3, img_4, img_5],
      isShowVerification: false,
      loginMethod: 'email',
      loginForm: {
        username: '', // email
        password: '',
        agree: false
      },
      loginRules: {
        username: [{ required: true, trigger: 'blur', validator: validateUsername }],
        password: [{ required: true, trigger: 'blur', validator: validatePassword }],
      },
      projectTitle: setting.projectTitle || "WorldMall",
      protocolVisible: false,
      privacyVisible: false,
      passwordType: 'password',
      capsTooltip: false,
      loading: false,
      showDialog: false,
      redirect: undefined,
      otherQuery: {},
      countryList: country,
      activeAddress: '',
      isCanLogin: false,
      userVisible: false,
      loginBg: bg,
      kyc_get: {},
      searchCountry: '',
      userProcess: 0,
      // countryName: this.$t("请选择国家"),
      countryCode: '',
      languages: [
        {
          name: 'English',
          value: 'en'
        },
        // {
        //   name: '한국어',
        //   value: 'ko'
        // },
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
    },
    $route: {
      handler: function (route) {
        const query = route.query
        if (query) {
          this.redirect = query.redirect
          this.otherQuery = this.getOtherQuery(query)
        }
      },
      immediate: true
    },
    loginForm: {
      handler() {
        const res = Object.keys(this.loginForm).filter(key => {
          return this.loginForm[key] === ''
        })
        this.isCanLogin = res.length === 0
      },
      immediate: true,
      deep: true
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
    if (this.$route.query.token) {
      this.loginFree(this.$route.query.token)
      return
    }
    if (this.loginForm.username === '') {
      this.$refs.username.focus()
    } else if (this.loginForm.password === '') {
      this.$refs.password.focus()
    }
    this.loginForm.religionCode = parseInt(localStorage.getItem('religionCode') || setting.countryCode)

    this.countryList.sort((a, b) => {
      return this.$t(a.zh).localeCompare(this.$t(b.zh), i18n.locale)
    })
    this.$store.commit('chat/DELETE_CHAT_INTERVAL')
    this.$store.commit('chat/DELETE_MASSAGE_INTERVAL')
    window.addEventListener("keydown", (e) => {
      if (e.keyCode === 9) {
        let activeEl = document.activeElement;
        if (activeEl.id === 'username' || activeEl.id === "phone") {
          this.$refs.password.focus()
        }
      }
    });
  },
  destroyed() {
    // window.removeEventListener('storage', this.afterQRScan)
  },
  methods: {
    goRegister() {
      this.$router.push({
        path: '/register'
      });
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
        case 'de':
          lang = 'de';
          break;
        case 'fr':
          lang = 'fr';
          break;
        case 'es':
          lang = 'es';
          break;
        case 'ru':
          lang = 'ru'
          break
        case 'th':
          lang = 'th'
          break
        case 'pt':
          lang = 'pt'
          break
        case 'it':
          lang = 'it'
          break
        case 'ja':
          lang = 'ja'
          break
        case 'ms':
          lang = 'ms'
          break
        case 'ph':
          lang = 'ph'
          break
        case 'vi':
          lang = 'vi'
          break
        case 'ar':
          lang = 'ar'
          break
        case 'tr-TR':
        case 'tr':
          lang = 'tr'
          break
        case 'af-ZA':
        case 'af':
          lang = 'af'
          break
        case 'el':
          lang = 'el'
          break
        case 'id':
          lang = 'id'
          break
        case 'hi':
          lang = 'hi'
          break
        default:
          lang = val
      }
      this.languageName = (this.languages.find(item => item.value === val) || { name: 'English' }).name
      i18n.locale = lang;
    },
    onLogin() {
      if (['HIVE'].includes(setting.projectTitle)) {
        this.handleLogin()
      } else {
        if (!this.loginForm.agree && !this.setting.hideLoginProtocol) {
          this.$message.error(this.$t('请先同意商家规则'))
          return
        }
        this.isShowVerification = true
      }
    },
    onSuccess(msg) {
      // this.isShow = false; // 通过验证后，需要手动关闭模态框
      this.handleLogin()
    },
    onClose() {
      console.log(22)
      this.isShowVerification = false
    },
    clearPassword(value) {
      this.loginForm.password = value
    },
    checkCapslock(e) {
      const { key } = e
      this.capsTooltip = key && key.length === 1 && (key >= 'A' && key <= 'Z')
    },
    showPwd() {
      if (this.passwordType === 'password') {
        this.passwordType = ''
      } else {
        this.passwordType = 'password'
      }
      this.$nextTick(() => {
        this.$refs.password.focus()
      })
    },
    handleLogin() {
      const t = this
      this.isShowVerification = false
      if (this.loading) {
        return
      }
      if (this.loginForm.username === '') {
        this.$message.error(this.$t('请输入邮箱'))
        return
      }
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          t.loading = true
          let loginForm = {
            password: t.loginForm.password,
            username: t.loginForm.username,
            tz: 'Asia/Shanghai',
            lang: 'cn'
          }

          console.log('登录请求参数:', loginForm)

          // 调用登录API
          login2(loginForm).then(response => {
            console.log('登录API响应:', response)
            if (response && response.code === '0' && response.data && response.data.token) {
              setToken(response.data.token)
              t.$message({
                message: t.$t('登录成功'),
                type: 'success'
              })

              t.loading = false

              // 登录成功，重定向到首页或指定页面
              if (t.redirect) {
                t.$router.push({ path: t.redirect, query: t.otherQuery })
              } else {
                t.$router.push({ path: '/', query: t.otherQuery })
              }
            } else {
              t.loading = false
              const errorMsg = (response && response.msg) ? response.msg : t.$t('登录失败，请稍后重试')
              t.$message.error(errorMsg)
            }
          }).catch(error => {
            t.loading = false
            console.error('登录失败:', error)
            t.$message.error(error.message || error.msg || t.$t('登录失败，请稍后重试'))
          })
        } else {
          console.log('表单验证失败')
          return false
        }
      })
    },
    loginFree(token) {
      loginFree({ token }).then((e) => {
        setToken(e.data.token)
        let redirect = this.$route.query.redirect
        if (redirect) {
          this.$router.push({ path: redirect, query: this.otherQuery })
        } else {
          this.$router.push({ path: '/', query: this.otherQuery })
        }
      }).catch((e) => {
        console.log('错误', e)
      })
    },
    getOtherQuery(query) {
      return Object.keys(query).reduce((acc, cur) => {
        if (cur !== 'redirect') {
          acc[cur] = query[cur]
        }
        return acc
      }, {})
    },
    handleLoginMethod(method) {
      this.loginMethod = method
      this.loginForm.username = ''
      this.loginForm.password = ''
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
      font-size: 15px;
      border: none;
      border-bottom: 1px solid #999;
      border-radius: 56px;
    }
  }

  width: 100vw;
  min-width: 1000px;
  height: 100vh;
  position: relative;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: start;
  -ms-flex-align: start;
  align-items: flex-start;

  .bg-content {
    -webkit-box-flex: 1;
    -ms-flex: 1;
    flex: 1;
    height: 100vh;
    background-repeat: no-repeat;
    background-size: cover;
    overflow: hidden;
    position: relative;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;

    &::before {
      content: "";
      display: block;
      width: 100%;
      height: 100%;
      position: absolute;
      opacity: .75;
      background-image: -webkit-gradient(linear, left top, left bottom, from(#4f46e5), color-stop(#3b82f6), to(rgba(79, 70, 229, 0)));
      background-image: linear-gradient(180deg, #4f46e5, #3b82f6, rgba(79, 70, 229, 0));
      z-index: 0;
    }

    .txt-content {
      color: #fff;
      z-index: 10;
      padding: 0 30px;

      h1 {
        font-weight: 700;
        margin: 0;
        margin-bottom: 20px;
        font-size: 48px;
      }
    }

    .circles {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;

      li {
        position: absolute;
        display: block;
        list-style: none;
        width: 20px;
        height: 20px;
        background: hsla(0, 0%, 100%, .2);
        -webkit-animation: animate-data-v-bc0a2fce 25s linear infinite;
        animation: animate-data-v-bc0a2fce 25s linear infinite;
        bottom: -150px;

        &:first-child {
          left: 25%;
          width: 80px;
          height: 80px;
          -webkit-animation-delay: 0s;
          animation-delay: 0s
        }

        &:nth-child(2) {
          left: 10%;
          width: 20px;
          height: 20px;
          -webkit-animation-delay: 2s;
          animation-delay: 2s;
          -webkit-animation-duration: 12s;
          animation-duration: 12s
        }

        &:nth-child(3) {
          left: 70%;
          width: 20px;
          height: 20px;
          -webkit-animation-delay: 4s;
          animation-delay: 4s
        }

        &:nth-child(4) {
          left: 40%;
          width: 60px;
          height: 60px;
          -webkit-animation-delay: 0s;
          animation-delay: 0s;
          -webkit-animation-duration: 18s;
          animation-duration: 18s
        }

        &:nth-child(5) {
          left: 65%;
          width: 20px;
          height: 20px;
          -webkit-animation-delay: 0s;
          animation-delay: 0s
        }

        &:nth-child(6) {
          left: 75%;
          width: 110px;
          height: 110px;
          -webkit-animation-delay: 3s;
          animation-delay: 3s
        }

        &:nth-child(7) {
          left: 35%;
          width: 150px;
          height: 150px;
          -webkit-animation-delay: 7s;
          animation-delay: 7s
        }

        &:nth-child(8) {
          left: 50%;
          width: 25px;
          height: 25px;
          -webkit-animation-delay: 15s;
          animation-delay: 15s;
          -webkit-animation-duration: 45s;
          animation-duration: 45s
        }

        &:nth-child(9) {
          left: 20%;
          width: 15px;
          height: 15px;
          -webkit-animation-delay: 2s;
          animation-delay: 2s;
          -webkit-animation-duration: 35s;
          animation-duration: 35s
        }

        &:nth-child(10) {
          left: 85%;
          width: 150px;
          height: 150px;
          -webkit-animation-delay: 0s;
          animation-delay: 0s;
          -webkit-animation-duration: 11s;
          animation-duration: 11s
        }
      }
    }
  }

  .login-content {
    width: 40%;
    height: 100vh;
    min-width: 550px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    padding: 7%;

    .header-info {
      text-align: center;

      h2 {
        margin: 0;
        color: #111826;
        font-size: 38px;
      }

      p {
        margin-top: 10px;
        color: #6c727f;
      }
    }

    .login-input-content {
      margin-top: 40px;

      .footer-tips {
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 20px;
        font-size: 14px;
        color: #666;
      }

      .login-input {
        position: relative;

        .input-icon {
          position: absolute;
          left: 12px;
          z-index: 10;
          top: 50%;
          transform: translateY(-50%);
          width: 30px;
          height: 30px;
        }

        .input-dropdown {
          position: absolute;
          left: 30px;
          z-index: 10;
          top: 50%;
          transform: translateY(-50%);
          width: 80px;
          height: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #000;
        }
      }

      .login-button {
        display: block;
        width: 100%;
        height: 56px;
        border-radius: 56px;
        font-weight: 700;
        font-size: 16px;
        background-color: #1552f0;
      }
    }

    .type-content {
      display: -webkit-box;
      display: -ms-flexbox;
      display: flex;
      -webkit-box-align: center;
      -ms-flex-align: center;
      align-items: center;
      gap: 50px;
      margin-top: 50px;

      .item {
        font-size: 21px;
        font-weight: 700;
        padding-bottom: 14px;
        cursor: pointer;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
        -webkit-transition: all .3s ease;
        transition: all .3s ease;
        position: relative;

        &.active {
          color: #1552f0;

          &::after {
            width: 100%;
          }
        }

        &::after {
          content: "";
          display: block;
          width: 0;
          height: 4px;
          background-color: #1552f0;
          position: absolute;
          left: 0;
          bottom: 0;
          -webkit-transition: all .3s ease;
          transition: all .3s ease;
        }
      }
    }
  }
}

.phone-input {
  ::v-deep {
    .el-input__inner {
      text-indent: 30px;
    }
  }
}

::v-deep {
  .el-dropdown {
    color: #FFFFFF;
  }

  .el-input__inner {
    text-indent: 24px;
  }

  .icon-search .el-input__inner {
    text-indent: 0px;
  }
}

.login {
  width: 100%;
  height: 100%;
  padding: 0;
  margin: auto;
  display: flex;
  justify-content: center;
  align-items: center;

  ::v-deep {

    .el-textarea__inner,
    .el-input__inner {
      background: transparent !important;
      color: #FFFFFF;
      height: 50px;
    }
  }

  .login-content {
    height: 586px;
    width: 550px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;

    .login-logo {
      width: auto;
      height: 136px;

      .el-image {
        width: 100%;
        height: 100%;
      }
    }

    .shop-name {
      font-family: 'Roboto';
      font-style: normal;
      height: 30px;
      line-height: 30px;
      font-weight: 600;
      font-size: 30px;
      color: #FFFFFF;
      margin: 12px;
    }

    .shop-text {
      font-family: 'Roboto';
      font-style: normal;
      font-weight: 400;
      font-size: 24px;
      line-height: 28px;
      text-align: center;
      color: #C4C4C4;
      margin-top: 30px;
    }

    .login-container {
      .login-tab {
        display: flex;
        justify-content: center;
        align-items: center;

        .login-tab-item {

          text-align: center;
          margin: 24px 65px;
          font-family: 'Roboto';
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 16px;
          color: #FFFFFF;
          cursor: pointer;
          padding: 0 12px;

          &.active {
            color: #3E73FF;
            position: relative;

            &::after {
              position: absolute;
              content: '';
              background-color: #3E73FF;
              width: 100%;
              height: 2px;
              left: 0;
              bottom: -10px;
            }
          }
        }
      }

      .login-input-content {
        position: relative;

        .login-input {
          margin-bottom: 24px;
          position: relative;


          .input-icon {
            position: absolute;
            left: 12px;
            z-index: 10;
            top: 50%;
            transform: translateY(-50%);
            width: 20px;
            height: 20px;
          }

          &.password {
            position: relative;


          }
        }

        .input-dropdown {
          position: absolute;
          left: 30px;
          z-index: 10;
          top: 50%;
          transform: translateY(-50%);
          width: 80px;
          height: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .login-button {
          width: 100%;
          margin-bottom: 24px;
          height: 50px;
        }
      }
    }
  }
}

.project-dropdown {
  //设置高度才能显示出滚动条 !important
  height: 200px;
  overflow: auto;
  width: 378px;
  transform: translate(119px, 2px);
}

.rtl .project-dropdown {
  transform: translate(-119px, 2px);
}

@-webkit-keyframes animate-data-v-bc0a2fce {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
    border-radius: 0
  }

  to {
    transform: translateY(-1000px) rotate(2turn);
    opacity: 0;
    border-radius: 50%
  }
}

@keyframes animate-data-v-bc0a2fce {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
    border-radius: 0
  }

  to {
    transform: translateY(-1000px) rotate(2turn);
    opacity: 0;
    border-radius: 50%
  }
}
</style>