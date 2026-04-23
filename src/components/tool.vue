<template>
  <div class="tool">
      <div v-for="(item,index) in toolArr.result" :key="index" @click="trackAndOpen(item, '开发工具')" style="cursor: pointer;">
             <div class="inlineBorder">
                  <img class="toolBackImg" :src="item.toolImg" alt="">
                <h4>{{item.toolName}}</h4>
                <p>{{item.toolDetails}}</p>
        </div>
      </div>
  </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  data () {
    return {
      toolArr:[],//资讯
    }
  },
    methods: {
    
     getToolJson () {
         this.$http.get('static/tool.json',{
          }).then(function(result) {
              this.toolArr=result.data
          }.bind(this))
     },
     
     trackAndOpen(item, category) {
       this.trackClick(item, category)
       if (item.toolLink) {
         window.open(item.toolLink, '_blank')
       }
     },
     
     trackClick(item, category) {
       try {
         let behaviorData = JSON.parse(localStorage.getItem('userBehaviorData') || '{}')
         if (!behaviorData.clickHistory) {
           behaviorData.clickHistory = []
         }
         
         const clickRecord = {
           toolId: item.toolId || item.toolName,
           toolName: item.toolName,
           toolLink: item.toolLink,
           category: category,
           action: '点击',
           source: '工具页面',
           timestamp: Date.now()
         }
         
         behaviorData.clickHistory.unshift(clickRecord)
         behaviorData.clickHistory = behaviorData.clickHistory.slice(0, 50)
         
         localStorage.setItem('userBehaviorData', JSON.stringify(behaviorData))
       } catch (e) {
         console.error('记录点击行为失败:', e)
       }
     }
  },
  created() {
      this. getToolJson()
    }
    }
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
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
    border: 1px solid #ddd;
    border-radius: 5px;
    position: relative;
    cursor: pointer;
    display: inline-block;
    margin: 6px 16px;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
}
a h4{
    color: #000;
}
a p{
    font-size: 12px;
    color: #999;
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
    border: 1px solid #689eff;
    z-index: 0;
}
</style>
