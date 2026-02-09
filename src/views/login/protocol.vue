<template>
  <el-dialog 
    :visible.sync="isShow" 
    :title="$t('商家规则')" 
    width="700px" 
    @close="$emit('closeProtocol')"
    class="merchant-rules-dialog"
  >
    <div class="merchant-rules-content">
      <div class="section">
        <h3>{{ $t('一、基本规则') }}</h3>
        <p>1.1 {{ $t('商家应遵守本平台的所有规则和政策，并严格遵守国家相关法律法规。') }}</p>
        <p>1.2 {{ $t('商家应提供真实、准确、完整的注册信息，并保证信息的及时更新。') }}</p>
        <p>1.3 {{ $t('商家应妥善保管账号和密码，对通过该账号进行的所有活动负全部责任。') }}</p>
        <p>1.4 {{ $t('商家应按照平台要求完成实名认证，确保身份信息的真实性。') }}</p>
      </div>

      <div class="section">
        <h3>{{ $t('二、商品管理规则') }}</h3>
        <p>2.1 {{ $t('商家上传的所有商品信息必须真实、准确，不得有虚假宣传或误导性描述。') }}</p>
        <p>2.2 {{ $t('商品价格应合理标注，不得虚构原价、虚假折扣或进行其他价格欺诈行为。') }}</p>
        <p>2.3 {{ $t('商品图片必须为实物拍摄或官方图片，不得盗用他人图片或使用与实物严重不符的图片。') }}</p>
        <p>2.4 {{ $t('禁止发布以下商品：') }}</p>
        <ul>
          <li>{{ $t('违反国家法律法规的商品') }}</li>
          <li>{{ $t('侵犯知识产权的商品') }}</li>
          <li>{{ $t('假冒伪劣商品') }}</li>
          <li>{{ $t('危险物品及管制物品') }}</li>
        </ul>
      </div>

      <div class="section">
        <h3>{{ $t('三、交易规则') }}</h3>
        <p>3.1 {{ $t('商家应在承诺的时间内处理订单并发货，不得无故拖延。') }}</p>
        <p>3.2 {{ $t('商家应保留完整的交易记录，以便解决可能出现的争议。') }}</p>
        <p>3.3 {{ $t('商家不得以任何理由诱导买家在平台外交易。') }}</p>
        <p>3.4 {{ $t('商家应根据实际情况设置合理的运费和其他费用，不得在交易过程中增加未事先告知的费用。') }}</p>
      </div>

      <div class="section">
        <h3>{{ $t('四、售后服务规则') }}</h3>
        <p>4.1 {{ $t('商家应按照承诺提供售后服务，包括但不限于退换货、维修等服务。') }}</p>
        <p>4.2 {{ $t('对于符合退换货条件的商品，商家不得无理拒绝或拖延处理。') }}</p>
        <p>4.3 {{ $t('商家应在平台规定的时间内响应和处理买家的售后申请。') }}</p>
        <p>4.4 {{ $t('商家应尊重买家的合法权益，积极解决交易纠纷。') }}</p>
      </div>

      <div class="section">
        <h3>{{ $t('五、违规处罚') }}</h3>
        <p>5.1 {{ $t('商家违反本规则的，平台有权根据违规情节对商家采取警告、限制功能、店铺屏蔽直至永久关闭店铺等处罚措施。') }}</p>
        <p>5.2 {{ $t('对于情节严重的违规行为，平台将保留追究商家法律责任的权利。') }}</p>
        <p>5.3 {{ $t('因违规行为导致的所有损失和责任由商家自行承担。') }}</p>
      </div>

      <div class="section">
        <h3>{{ $t('六、规则更新') }}</h3>
        <p>6.1 {{ $t('平台有权根据需要修改本规则，修改后的规则将在平台公布。') }}</p>
        <p>6.2 {{ $t('商家继续使用平台服务的，视为接受修改后的规则。') }}</p>
      </div>

      <div class="section">
        <h3>{{ $t('七、其他规定') }}</h3>
        <p>7.1 {{ $t('本规则未尽事宜，依照国家相关法律法规及平台其他规定执行。') }}</p>
        <p>7.2 {{ $t('本规则的解释权归本平台所有。') }}</p>
      </div>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="closeDialog">{{ $t('我已阅读并同意') }}</el-button>
    </span>
  </el-dialog>
</template>

<script>
export default {
  name: 'Protocol',
  data() {
    return {
      isShow: true
    }
  },
  methods: {
    closeDialog() {
      this.$emit('closeProtocol')
    }
  }
}
</script>

<style scoped>
.merchant-rules-dialog >>> .el-dialog__header {
  padding: 20px;
  border-bottom: 1px solid #e4e7ed;
  background-color: #f5f7fa;
}

.merchant-rules-dialog >>> .el-dialog__title {
  font-weight: bold;
  color: #303133;
}

.merchant-rules-content {
  max-height: 500px;
  overflow-y: auto;
  padding: 0 10px;
}

.section {
  margin-bottom: 20px;
}

.section h3 {
  font-size: 18px;
  color: #303133;
  margin-bottom: 15px;
  font-weight: 600;
  border-left: 4px solid #409EFF;
  padding-left: 10px;
}

.section p, .section li {
  font-size: 14px;
  color: #606266;
  line-height: 1.6;
  margin-bottom: 10px;
  text-align: justify;
}

.section ul {
  padding-left: 20px;
  margin-bottom: 10px;
}

.section ul li {
  margin-bottom: 5px;
}
</style>
