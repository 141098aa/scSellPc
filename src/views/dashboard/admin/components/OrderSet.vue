<template>
  <div class="order-set">
    <el-card class="order">
      <div class="text">{{ $t('订单统计') }}</div>
      <div class="list">
        <div class="list-item">
          <div class="number">
            <span>
              {{ data.orderNum || 0 }}
            </span>
          </div>
<!--          <count-to :duration="3000" :end-val="data.orderNum" :start-val="0" class="card-panel-num"/>-->
          <div class="name">{{ $t('总订单') }}</div>
        </div>
        <div class="list-item">
          <div class="number">
            <span>
              {{ data.orderIng || 0 }}
            </span>
          </div>
<!--          <count-to :duration="3000" :end-val="data.orderIng" :start-val="0" class="card-panel-num"/>-->
          <div class="name">{{ $t('进行中') }}</div>
        </div>
        <div class="list-item">
          <div class="number">
            <span>
              {{ data.orderFinish || 0 }}
            </span>
          </div>
<!--          <count-to :duration="3000" :end-val="data.orderFinish" :start-val="0" class="card-panel-num"/>-->
          <div class="name">{{ $t('已完成') }}</div>
        </div>
        <div class="list-item">
          <div class="number">
            <span>
              {{ data.orderCancel || 0 }}
            </span>
          </div>
<!--          <count-to :duration="3000" :end-val="data.orderCancel" :start-val="0" class="card-panel-num"/>-->
          <div class="name">{{ $t('取消订单') }}</div>
        </div>
      </div>
    </el-card>
<!--    <el-card class="set">-->
<!--      <div v-if='merchantInfo.sellerKycFlag === "1"'-->
<!--           style="display: flex;justify-content: center;align-items: center;width: 100%;height: 180px">-->
<!--        <img :src="sellerKycImage" style="width: 142px;height: 142px;"/>-->
<!--      </div>-->
<!--      <div v-else>-->
<!--        <div class="text">{{ $t('店铺设置') }}</div>-->
<!--        <div class="main">-->
<!--          <p style="line-height: 60px">{{ $t('管理和设置您的店铺') }}</p>-->
<!--          <el-button style="background: #1552F0; border: 1px solid #1552F0;margin-bottom: 24px;"-->
<!--                     @click="intoShopSetting">-->
<!--            {{ $t('立即设置') }}-->
<!--          </el-button>-->
<!--        </div>-->
<!--      </div>-->
<!--    </el-card>-->
  </div>
</template>

<script>
import CountTo from "vue-count-to";

export default {
  name: "order-set",
  components: {
    CountTo,
  },
  props: {
    data: {
      //类型不匹配会警告
      type: [Object],
      default: 0,
      required: true,
      // 返回值不是 true,会警告
    }
  },
  computed: {
    merchantInfo() {
      return this.$store.getters.merchantInfo
    }
  },
  data() {
    return {
      sellerKycImage: require("@/assets/image/auth/sellerKyc.png"),
    };
  },
  methods: {
    intoShopSetting() {
      this.$router.push({path: "/other/shopSetting"});
    }
  }
};
</script>

<style lang="scss" scoped>
.order-set {
  width: 100%;

  .order {
    //height: 320px;
    //height: 571px;
    width: 100%;
    background-color: #fff;

    box-sizing: border-box;
    box-shadow: none !important;
    -webkit-box-shadow: none !important;

    .text{
      font-size: 16px;
      line-height: 26px;
      font-weight: 700;
      color: #071437;
      margin-bottom: 0;
    }

    .list {
      display: flex;
      flex: 1;
      height: 320px;
      padding-top: 20px;
      box-sizing: border-box;
      background-color: #fff;
      flex-wrap: wrap;
      font-size: 14px;
      color: #252f4a;

      &-item {
        width: 33.3333%;
        height: 130px;
        float: left;
        overflow: hidden;
        padding: 50px 5px 0;

        .number{
          width: 100%;
          height: 30px;
          font-size: 22px;
          font-weight: 700;
          -webkit-transition: all .2s ease;
          transition: all .2s ease;
          color: #071437;
          display: -webkit-box;
          display: -ms-flexbox;
          display: flex;
          -webkit-box-pack: center;
          -ms-flex-pack: center;
          justify-content: center;
        }

        .name{
          margin-top: 10px;
          font-size: 14px;
          line-height: 16px;
          color: #252f4a;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          text-align: center;
        }
      }
    }
  }

  //.set {
  //  height: 220px;
  //  width: 100%;
  //  background-color: #fff;
  //  box-sizing: border-box;
  //  box-shadow: none !important;
  //  -webkit-box-shadow: none !important;
  //
  //  .main {
  //    text-align: center;
  //
  //    ::v-deep .el-button {
  //      background-color: #e99d42;
  //      color: #fff;
  //    }
  //  }
  //}

  .text {
    color: #333;
    font-size: 18px;
    font-weight: 500;
    margin-bottom: 36px
  }

  .card-panel-num {
    color: #071437;
    font-weight: 700;
    font-size: 22px;
    line-height: 60px;
  }
}
</style>
