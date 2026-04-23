<template>
<div>
    <h3 class="homeTitle">{{ $t('common.myProject') }}</h3>
        <div  class="tool">
        <a :href="item.toolLink" v-for="(item,index) in toolArr.project" :key="index" target="_blank"  :title="item.toolName">
                <div class="inlineBorder">
                    <img class="toolBackImg" :src="item.toolImg" alt="">
                <h4>{{item.toolName}}</h4>
                <p>{{item.toolDetails}}</p>
        </div>
        </a>
    </div>
    <h3 class="homeTitle">{{ $t('common.xiaoziH5') }}</h3>
        <div  class="tool">
        <a :href="item.toolLink" v-for="(item,index) in toolArr.xiaozi" :key="index" target="_blank"  :title="item.toolName">
                <div class="inlineBorder">
                <h4>{{item.toolName}}</h4>
                <p>{{item.toolDetails}}</p>
        </div>
        </a>
    </div>
    <h3 class="homeTitle">{{ $t('common.pilipaH5') }}</h3>
        <div  class="tool">
        <a :href="item.toolLink" v-for="(item,index) in toolArr.pilipa" :key="index" target="_blank"  :title="item.toolName">
                <div class="inlineBorder">
                <h4>{{item.toolName}}</h4>
                <p>{{item.toolDetails}}</p>
        </div>
        </a>
    </div>
    <h3 class="homeTitle">{{ $t('common.wechatQrH5') }}</h3>
        <div  class="tool">
        <a :href="item.toolLink" v-for="(item,index) in toolArr.wechartProject" :key="index" target="_blank"  :title="item.toolName">
                <div class="inlineBorder">
                <h4>{{item.toolName}}</h4>
                <p>{{item.toolDetails}}</p>
                <img class="qRcode" :src="item.toolImg" alt="">
        </div>
        </a>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  data () {
    return {
      toolArr:[],
    }
  },
    methods: {
    
     getToolJson () {
         this.$http.get('static/tool.json',{
          }).then(function(result) {
              this.toolArr=result.data
          }.bind(this))
     }
  },
  created() {
      this.getToolJson()
    }
    }
</script>

<style scoped>
.tool{
    display: flex;
     -webkit-box-pack: left;
    -ms-flex-pack: left;
    justify-content: left;
    width: 100%;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
}
.inlineBorder{
width: 300px;
    height: 100px;
    border: 1px solid var(--border-color);
    border-radius: 5px;
    position: relative;
    cursor: pointer;
    display: inline-block;
    margin: 6px 16px;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    position: relative;
    background: var(--card-bg);
}
a h4{
    color: var(--link-color);
}
a p{
    font-size: 12px;
    color: var(--text-secondary);
    position: absolute;
    width: 80%;
    left: 10%;
    margin: 0;
    top: 60px;
}
.toolBackImg{
    position: absolute;
    top: 10px;
    left: 5px;
    width: 80px;
    height: 80px;
    border-radius: 80px;
    border: 1px solid var(--primary-color);
    z-index: 0;
}
.homeTitle{
    color: var(--primary-color);
    text-align: left;
    padding-left: 16px;
}
.qRcode{
    position: absolute;
    top: 10px;
    left: 5px;
    width: 80px;
}
</style>
