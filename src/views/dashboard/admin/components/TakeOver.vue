<template>
  <el-card class="take-over active">
<!--    <div class="take-over-title">{{ $t('仪表盘') }}</div>-->
    <div class="take-over-content">
      <el-row :gutter="15">
        <el-col :span="12">
          <div class="take-over-content-box">
            <div class="take-over-content-item color-1">
              <i class="el-icon-goods"></i>
              <div class="take-over-content-item-number">
                <FormatNumberShow :data="data.goodsNum"/>
              </div>
              <div class="take-over-content-item-title">{{ $t('商品总数') }}</div>
            </div>
            <div class="take-over-content-item color-2">
              <i class="el-icon-money"></i>
              <div class="take-over-content-item-number">
                <FormatNumberShow :data="data.totalSales" :currency="true"/>
              </div>
              <div class="take-over-content-item-title">{{ $t('销售总额') }}</div>
            </div>
            <div class="take-over-content-item color-3">
              <i class="el-icon-s-order"></i>
              <div class="take-over-content-item-number">
                <FormatNumberShow :data="data.orderNum"/>
              </div>
              <div class="take-over-content-item-title">{{ $t('总订单') }}</div>
            </div>
            <div class="take-over-content-item color-4">
              <i class="el-icon-coin"></i>
              <div class="take-over-content-item-number">
                <FormatNumberShow :data="data.totalProfit" :currency="true"/>
              </div>
              <div class="take-over-content-item-title">{{ $t('总利润') }}</div>
            </div>
          </div>
        </el-col>
        <el-col :span="12">
          <PanCount :data="data"/>
        </el-col>
      </el-row>

    </div>
  </el-card>
</template>

<script>
import FormatNumberShow from "@/components/FormatNumberShow";
import PanCount from "@/views/dashboard/admin/components/PanCount.vue";

export default {
  name: "TakeOver",
  data() {
    return {}
  },
  components: {
    PanCount,
    FormatNumberShow
  },
  props: {
    data: {
      type: Object,
      default: {
        goodsNum: 0,
        totalSales: 0,
        orderNum: 0,
        totalProfit: 0
      },
      required: true,
    }
  },
  filters: {
    formatNumber(value = 0) {
      if (value) {
        return (value + '').replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      } else {
        return value
      }
    },
    formatMoney(num = 0) {
      const numStr = num.toString().split('.'); //先转为字符串，再分开整数和小数部分
      let numInt = numStr[0]; // 整数部分
      let numDec = numStr.length > 1 ? '.' + numStr[1] : '.'; // 小数部分，只有原数字存在小数点的时候，分割完长度才会大于1
      while (3 - numDec.length) numDec += '0';  //补0，只有整数的补2个，有一位小数的补1个
      let resultInt = ''; //存储整数部分处理结果
      while (numInt.length > 3) {     //当剩余整数部分长度大于3时继续处理
        resultInt = ',' + numInt.slice(-3) + resultInt;  //把后三位截出来，和处理结果拼在一起，前面加逗号
        numInt = numInt.slice(0, -3); // 剩下的部分是除去刚刚截掉的3位的部分
      }
      return numInt + resultInt + numDec; //结果是“剩余的不足3位的整数”+“处理好的整数结果”+“小数部分”
    }
  },
  methods: {
    formatNumberShow(value, fixed = false) {
      return undefined;
    }
  }
}
</script>

<style lang="scss" scoped>
::v-deep .el-card.is-always-shadow{

  box-shadow: none !important;
  -webkit-box-shadow: none !important;
}
.take-over {
  width: 100%;
  //height: 0;
  background-color: unset;
  transition: height 1s;
  overflow: hidden;
  padding: 0;
  box-shadow: none !important;
  -webkit-box-shadow: none !important;
  border: none;

  &.active {
    //height: 190px;
  }

  ::v-deep .el-card__body{
    padding: 0 !important;
  }


  .take-over-title {
    font-family: 'Roboto';
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 19px;
    height: 19px;
    color: #000000;
    margin-bottom: 12px;
  }

  .take-over-content {

    .take-over-content-box{
      .take-over-content-item{
        height: 170px;
        width: calc(50% - 7.5px);
        margin-top: 15px;
        padding: 20px;
        float: left;
        border-radius: 8px;
        -webkit-box-shadow: 0 0 20px 0 rgba(76, 87, 125, .02);
        box-shadow: 0 0 20px 0 rgba(76, 87, 125, .02);
        color: #fff;

        &:nth-child(odd) {
          margin-right: 7.5px;
        }
        &:nth-child(-n+2) {
          margin-top: 0;
        }
        &:nth-child(2n) {
          margin-left: 7.5px;
        }
      }


    }

    .take-over-content-item {
      //margin-right: 20px;
      //flex: 1;
      //display: flex;
      //justify-content: center;
      //align-items: center;
      //height: 120px;
      //flex-direction: column;
      //border-radius: 4px;
      i{
        font-size: 30px;
      }
      .take-over-content-item-number {
        margin-top: 15px;
        font-family: 'Roboto';
        font-style: normal;
        font-weight: 600;
        font-size: 26px;
        line-height: 42px;
        color: #FFFFFF;
      }

      .take-over-content-item-title {
        font-family: 'Roboto';
        font-style: normal;
        font-weight: 400;
        font-size: 14px;
        line-height: 16px;
        color: #FFFFFF;
      }

      &:last-child {
        margin-right: 0;
      }

      &.color-1 {
        background-color: rgb(248, 40, 90);
      }

      &.color-2 {
        background-color: rgb(27, 132, 255);
      }

      &.color-3 {
        background-color: rgb(114, 57, 234);
      }

      &.color-4 {
        background-color: rgb(23, 198, 83);
      }
    }
  }
}
</style>
