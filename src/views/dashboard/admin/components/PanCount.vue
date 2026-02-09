<template>
  <!--  <div class="pan-count">-->
  <!--    <el-card class="pan-count__traffic">-->
  <!--      <div class="text">{{ $t('店铺概况') }}</div>-->
  <!--      <div class="list">-->
  <!--        <div class="list-item">-->
  <!--          {{ (data.rating || 0).toFloor(1) }}-->
  <!--          <div class="list-item-text">{{ $t('综合评分') }}</div>-->
  <!--        </div>-->
  <!--        <div class="list-item">-->
  <!--          <FormatNumberShow :data="data.creditScore"/>-->
  <!--          <div class="list-item-text">-->
  <!--            <span>{{ $t('卖家信用分') }}</span>-->
  <!--            <span>-->
  <!--              <i class="el-icon-question"-->
  <!--                 style="cursor: pointer;color: #cccccc;margin-left: 4px;font-size: 16px;position: relative;top: 2px;"-->
  <!--                 @click="intoPage"></i>-->
  <!--            </span>-->
  <!--          </div>-->
  <!--        </div>-->
  <!--        <div class="list-item">-->
  <!--          <FormatNumberShow :data="(data.focusCount)||0"/>-->
  <!--          <div class="list-item-text">{{ $t('店铺关注') }}</div>-->
  <!--        </div>-->
  <!--      </div>-->
  <!--    </el-card>-->
  <!--    <el-card class="pan-count__traffic">-->
  <!--      <div class="text">{{ $t('流量概况') }}</div>-->
  <!--      <div class="list">-->
  <!--        <div class="list-item">-->
  <!--          <FormatNumberShow :data="data.visits1Today"/>-->
  <!--          <div class="list-item-text">{{ $t('今日访客数') }}</div>-->
  <!--        </div>-->
  <!--        <div class="list-item">-->
  <!--          <FormatNumberShow :data="data.visits7Today"/>-->
  <!--          <div class="list-item-text">{{ $t('7日访客数') }}</div>-->
  <!--        </div>-->
  <!--        <div class="list-item">-->
  <!--          <FormatNumberShow :data="data.visits30Today"/>-->
  <!--          <div class="list-item-text">{{ $t('30日访客数') }}</div>-->
  <!--        </div>-->
  <!--      </div>-->
  <!--    </el-card>-->
  <!--    <el-card class="pan-count__traffic">-->
  <!--      <div class="text">{{ $t('今日概况') }}</div>-->
  <!--      <div class="list">-->
  <!--        <div class="list-item">-->
  <!--          <FormatNumberShow :data="data.todayOrder"/>-->
  <!--          <div class="list-item-text">{{ $t('今日订单') }}</div>-->
  <!--        </div>-->
  <!--        <div class="list-item">-->
  <!--          <div>-->
  <!--            <FormatNumberShow :data="data.todaySales" :currency="true"/>-->
  <!--          </div>-->
  <!--          <div class="list-item-text">{{ $t('今日销售额') }}</div>-->
  <!--        </div>-->
  <!--        <div class="list-item">-->
  <!--          <div>-->
  <!--            <FormatNumberShow :data="data.todayProfit" :currency="true"/>-->
  <!--          </div>-->
  <!--          <div class="list-item-text">{{ $t('预计利润') }}</div>-->
  <!--        </div>-->
  <!--      </div>-->
  <!--    </el-card>-->
  <!--  </div>-->
  <div class="pan-count">
    <div class="bottom-block clearfix">
      <div class="item">
        <div class="title">{{ $t('店铺概况') }}</div>
        <div class="store-block">
          <div class="list-item">
            <div class="icon">
              <i class="el-icon-star-off"/>
            </div>
            <div class="info">
              <div
                class="number"
                style="color: rgb(27, 132, 255);"
              >
                <div
                  style="display: inline-block;"
                >
                  <span>
                    {{ (data.rating || 0).toFloor(1) }}
                  </span>
                </div>
              </div>
              <p>{{ $t('综合评分') }}</p>
            </div>
          </div>
          <div class="list-item">
            <div class="icon">
              <i class="el-icon-star-off"/>
              <i class="el-icon-question"
                 style="cursor: pointer;color: #cccccc;margin-left: 4px;font-size: 16px;position: absolute;top: -6px; right: -8px"
                 @click="intoPage"></i>
            </div>
            <div class="info">
              <div
                class="number"
                style="color: rgb(27, 132, 255);"
              >
                <div
                  style="display: inline-block;"
                >
                  <span>
                    {{ (data.creditScore || 0).toFloor(1) }}
                  </span>
                </div>
              </div>
              <p>{{ $t('卖家信用分') }}</p>
            </div>
          </div>
          <div class="list-item">
            <div class="icon">
              <i class="el-icon-star-off"/>
            </div>
            <div class="info">
              <div
                class="number"
                style="color: rgb(27, 132, 255);"
              >
                <div
                  style="display: inline-block;"
                >
                  <span>
                    {{ (data.focusCount || 0).toFloor(1) }}
                  </span>
                </div>
              </div>
              <p>{{ $t('店铺关注') }}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="item">
        <div class="title">{{ $t('流量概况') }}</div>
        <div class="store-block">
          <div class="list-item">
            <div class="icon">
              <i class="el-icon-date"/>
            </div>
            <div class="info">
              <div
                class="number"
                style="color: rgb(27, 132, 255);"
              >
                <div
                  style="display: inline-block;"
                >
                  <span>
                    {{ (data.visits1Today || 0).toFloor(1) }}
                  </span>
                </div>
              </div>
              <p>{{ $t('今日访客数') }}</p>
            </div>
          </div>
          <div class="list-item">
            <div class="icon">
              <i class="el-icon-date"/>
            </div>
            <div class="info">
              <div
                class="number"
                style="color: rgb(27, 132, 255);"
              >
                <div
                  style="display: inline-block;"
                >
                  <span>
                    {{ (data.visits7Today || 0).toFloor(1) }}
                  </span>
                </div>
              </div>
              <p>{{ $t('7日访客数') }}</p>
            </div>
          </div>
          <div class="list-item">
            <div class="icon">
              <i class="el-icon-date"/>
            </div>
            <div class="info">
              <div
                class="number"
                style="color: rgb(27, 132, 255);"
              >
                <div
                  style="display: inline-block;"
                >
                  <span>
                    {{ (data.visits30Today || 0).toFloor(1) }}
                  </span>
                </div>
              </div>
              <p>{{ $t('30日访客数') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="today-block">
      <div class="item">
        <div
          class="number"
          style="color: rgb(114, 57, 234);"
        >
          <div
            style="display: inline-block;"
          >
            <div>{{ data.todayOrder }}</div>
          </div>
        </div>
        <p>{{ $t('今日订单') }}</p>
      </div>
      <div class="item">
        <div
          class="number"
          style="color: rgb(27, 132, 255);"
        >
          <div
            style="display: inline-block;"
          >
            <div>{{ data.todaySales }}</div>
          </div>
        </div>
        <p>{{ $t('今日销售额') }}</p>
      </div>
      <div class="item">
        <div
          class="number"
          style="color: rgb(23, 198, 83);"
        >
          <div
            style="display: inline-block;"
          >
            <div>{{ data.todayProfit }}</div>
          </div>
        </div>
        <p>{{ $t('预计利润') }}</p>
      </div>
    </div>
<!--    <el-card class="pan-count__traffic">-->
<!--      <div class="text">{{ $t('今日概况') }}</div>-->
<!--      <div class="list">-->
<!--        <div class="list-item">-->
<!--          <FormatNumberShow :data="data.todayOrder"/>-->
<!--          <div class="list-item-text">{{ $t('今日订单') }}</div>-->
<!--        </div>-->
<!--        <div class="list-item">-->
<!--          <div>-->
<!--            <FormatNumberShow :data="data.todaySales" :currency="true"/>-->
<!--          </div>-->
<!--          <div class="list-item-text">{{ $t('今日销售额') }}</div>-->
<!--        </div>-->
<!--        <div class="list-item">-->
<!--          <div>-->
<!--            <FormatNumberShow :data="data.todayProfit" :currency="true"/>-->
<!--          </div>-->
<!--          <div class="list-item-text">{{ $t('预计利润') }}</div>-->
<!--        </div>-->
<!--      </div>-->
<!--    </el-card>-->
  </div>
</template>

<script>
import CountTo from "vue-count-to";
import FormatNumberShow from "@/components/FormatNumberShow";

export default {
  name: "pan-count",
  components: {
    CountTo,
    FormatNumberShow
  },
  props: {
    data: {
      //类型不匹配会警告
      type: [ Object ],
      default: 0,
      required: true,
      // 返回值不是 true,会警告
    }
  },
  data() {
    return {
      score: 4.7,
      tNumber: 875,
      sNumber: 3652,
      tNunmber: 1232,
      tOrder: 98,
      sOrder: 62121,
      pOrder: 12312,
    };
  },
  methods: {
    intoPage() {
      //打开新窗口，不显示地址栏
      const BASE_URL = window.location.protocol + "//" + window.location.host + '/'
      window.open(`${ BASE_URL }promote/#/shippingPolicy?lang=${ this.$store.getters.lang }`);
    }
  }
};
</script>

<style lang="scss" scoped>
.pan-count {
  //width: 100%;
  height: 200px;
  margin-bottom: 10px;

  .today-block {
    margin-top: 15px;
  }

  .bottom-block {
    .item {
      float: left;
      width: calc(50% - 7.5px);
      height: 250px;
      border-radius: 8px;
      -webkit-box-shadow: 0 0 20px 0 rgba(76, 87, 125, .02);
      box-shadow: 0 0 20px 0 rgba(76, 87, 125, .02);
      border: 1px solid #f1f1f4;
      background-color: #fff;
      padding: 15px;

      .title {
        font-size: 16px;
        color: #252f4a;
        margin-bottom: 20px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .store-block {
        .list-item {
          display: -webkit-box;
          display: -ms-flexbox;
          display: flex;
          -webkit-box-align: center;
          -ms-flex-align: center;
          align-items: center;
          margin-top: 20px;
          position: relative;

          .icon {
            width: 45px;
            height: 45px;
            position: relative;
            border-radius: 6px;
            display: -webkit-box;
            display: -ms-flexbox;
            display: flex;
            -webkit-box-align: center;
            -ms-flex-align: center;
            align-items: center;
            -webkit-box-pack: center;
            -ms-flex-pack: center;
            justify-content: center;
            background-color: #f1f1f4;

            i {
              font-size: 28px;
              color: rgb(27, 132, 255);
            }
          }

          .info {
            -webkit-box-flex: 1;
            -ms-flex: 1;
            flex: 1;
            padding-left: 15px;
            overflow: hidden;

            p {
              font-weight: 400;
              font-size: 14px;
              line-height: 16px;
              color: #252f4a;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .number {
              height: 30px;
              display: -webkit-box;
              display: -ms-flexbox;
              display: flex;
              position: relative;
              z-index: 2;
              font-size: 22px;
              font-weight: 700;
              -webkit-transition: all .2s ease;
              transition: all .2s ease;
            }
          }
        }
      }

      &:nth-child(odd) {
        margin-right: 7.5px;
      }
      &:nth-child(2n) {
        margin-left: 7.5px;
      }
    }
  }

  .today-block {
    .item{
      height: 90px;
      width: calc(33.33333% - 10px);
      background-color: #fff;
      float: left;
      margin-right: 15px;
      border-radius: 8px;
      -webkit-box-shadow: 0 0 20px 0 rgba(76, 87, 125, .02);
      box-shadow: 0 0 20px 0 rgba(76, 87, 125, .02);
      border: 1px solid #f1f1f4;
      position: relative;
      padding: 15px;
      overflow: hidden;

      &:last-child {
        margin-right: 0;
      }

      .number{
        height: 30px;
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
        position: relative;
        z-index: 2;
        font-size: 24px;
        font-weight: 700;
        -webkit-transition: all .2s ease;
        transition: all .2s ease;
      }
      P{
        position: relative;
        z-index: 2;
        font-weight: 400;
        font-size: 14px;
        line-height: 16px;
        color: #252f4a;
        margin: 10px 0 0;
        padding: 0;
      }
    }
  }

  .pan-count__traffic {
    display: flex;
    justify-content: flex-start;
    flex-direction: column;
    width: 100%;
    background: #FFFFFF;
    margin-right: 12px;

    &:nth-last-child(1) {
      margin-right: 0;
    }

    .list {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;

      .text {
        font-family: 'Roboto';
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 19px;
        color: #000000;
      }

      .list-item {
        text-align: center;
        font-family: 'Roboto';
        font-style: normal;
        font-weight: 600;
        font-size: 26px;
        line-height: 47px;
        color: #FFA63E;
        height: 140px;
        width: 33.33%;
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;

        .list-item-text {
          height: 40px;
          margin-top: 8px;
          font-family: 'Roboto';
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 16px;
          color: #000000;
          padding: 0 6px;
        }
      }
    }
  }


}

@media (max-width: 1550px) {
  .list-item {
    font-size: 24px !important;

    .list-item-text {
      font-size: 14px !important
    }
  }
}

@media (max-width: 1200px) {
  .list-item {
    font-size: 18px !important;

    .list-item-text {
      font-size: 14px !important
    }
  }
}
</style>
