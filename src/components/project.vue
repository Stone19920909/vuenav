<template>
<div class="project-container">
    <h3 class="homeTitle">myProject</h3>
        <div class="tool card-grid">
        <a :href="item.toolLink" v-for="(item,index) in toolArr.project" :key="index" target="_blank"  :title="item.toolName" class="card-link">
                <div class="inlineBorder card-item">
                    <img v-if="item.toolImg" class="toolBackImg" :src="item.toolImg" alt="">
                <h4>{{item.toolName}}</h4>
                <p>{{item.toolDetails}}</p>
        </div>
        </a>
    </div>
    <h3 class="homeTitle">小资H5</h3>
        <div class="tool card-grid">
        <a :href="item.toolLink" v-for="(item,index) in toolArr.xiaozi" :key="index" target="_blank"  :title="item.toolName" class="card-link">
                <div class="inlineBorder card-item card-item-simple">
                <h4>{{item.toolName}}</h4>
                <p>{{item.toolDetails}}</p>
        </div>
        </a>
    </div>
    <h3 class="homeTitle">pilipaH5</h3>
        <div class="tool card-grid">
        <a :href="item.toolLink" v-for="(item,index) in toolArr.pilipa" :key="index" target="_blank"  :title="item.toolName" class="card-link">
                <div class="inlineBorder card-item card-item-simple">
                <h4>{{item.toolName}}</h4>
                <p>{{item.toolDetails}}</p>
        </div>
        </a>
    </div>
    <h3 class="homeTitle">微信扫码的h5</h3>
        <div class="tool card-grid">
        <a :href="item.toolLink" v-for="(item,index) in toolArr.wechartProject" :key="index" target="_blank"  :title="item.toolName" class="card-link">
                <div class="inlineBorder card-item">
                <h4>{{item.toolName}}</h4>
                <p>{{item.toolDetails}}</p>
                <img v-if="item.toolImg" class="qRcode" :src="item.toolImg" alt="">
        </div>
        </a>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProjectPage',
  data () {
    return {
      toolArr:[]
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
.project-container {
    padding: 10px 5px;
}

.card-grid {
    display: flex;
    justify-content: flex-start;
    width: 100%;
    flex-wrap: wrap;
    gap: 8px;
}

.card-link {
    flex: 0 0 calc(33.333% - 8px);
    max-width: calc(33.333% - 8px);
    min-width: 260px;
    text-decoration: none;
}

.card-item {
    width: 100%;
    min-height: 100px;
    height: 100%;
    border: 1px solid var(--card-border, #ddd);
    border-radius: 8px;
    position: relative;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 15px;
    padding-left: 90px;
    box-sizing: border-box;
    transition: all 0.3s ease;
    background: var(--bg-card, #fff);
    overflow: hidden;
}

.card-item-simple {
    padding-left: 15px;
}

.card-item:hover {
    border-color: var(--primary-color, #689eff);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
}

.card-item h4 {
    color: var(--text-primary, #000);
    margin: 0;
    font-size: 15px;
    font-weight: 600;
    width: 100%;
    text-align: left;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.card-item p {
    font-size: 12px;
    color: var(--text-muted, #999);
    margin: 5px 0 0 0;
    width: 100%;
    text-align: left;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 1.4;
}

.toolBackImg {
    position: absolute;
    top: 10px;
    left: 10px;
    width: 70px;
    height: 70px;
    border-radius: 50%;
    border: 2px solid var(--primary-color, #689eff);
    z-index: 0;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.card-item:hover .toolBackImg {
    transform: scale(1.05);
}

.homeTitle {
    color: var(--primary-color, #689eff);
    text-align: left;
    padding-left: 5px;
    margin: 25px 0 15px 0;
    font-size: 16px;
    font-weight: 600;
    position: relative;
}

.homeTitle::before {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 4px;
    height: 18px;
    background: var(--primary-color, #689eff);
    border-radius: 2px;
}

.qRcode {
    position: absolute;
    top: 10px;
    left: 10px;
    width: 70px;
    height: 70px;
    border-radius: 8px;
    border: 2px solid #eee;
    object-fit: contain;
    transition: transform 0.3s ease;
}

.card-item:hover .qRcode {
    transform: scale(1.05);
}

@media screen and (max-width: 1400px) {
    .card-link {
        flex: 0 0 calc(50% - 8px);
        max-width: calc(50% - 8px);
        min-width: 240px;
    }
}

@media screen and (max-width: 992px) {
    .project-container {
        padding: 8px 3px;
    }
    
    .card-link {
        flex: 0 0 calc(50% - 6px);
        max-width: calc(50% - 6px);
        min-width: 200px;
    }
    
    .card-item {
        min-height: 90px;
        padding: 12px;
        padding-left: 75px;
    }
    
    .card-item-simple {
        padding-left: 12px;
    }
    
    .toolBackImg,
    .qRcode {
        width: 55px;
        height: 55px;
        top: 12px;
        left: 12px;
    }
    
    .homeTitle {
        font-size: 15px;
        margin: 20px 0 12px 0;
    }
}

@media screen and (max-width: 768px) {
    .card-link {
        flex: 0 0 100%;
        max-width: 100%;
        min-width: auto;
    }
    
    .card-grid {
        gap: 10px;
    }
    
    .card-item {
        min-height: 85px;
        padding: 15px;
        padding-left: 80px;
        border-radius: 10px;
    }
    
    .card-item-simple {
        padding-left: 15px;
    }
    
    .toolBackImg,
    .qRcode {
        width: 50px;
        height: 50px;
        top: 15px;
        left: 15px;
    }
    
    .card-item h4 {
        font-size: 14px;
    }
    
    .card-item p {
        font-size: 11px;
    }
    
    .homeTitle {
        font-size: 14px;
        margin: 18px 0 10px 0;
        padding-left: 8px;
    }
}

@media screen and (max-width: 576px) {
    .project-container {
        padding: 5px 0;
    }
    
    .card-item {
        min-height: 80px;
        padding: 12px;
        padding-left: 65px;
        border-radius: 8px;
    }
    
    .card-item-simple {
        padding-left: 12px;
    }
    
    .toolBackImg,
    .qRcode {
        width: 45px;
        height: 45px;
        top: 12px;
        left: 12px;
    }
    
    .card-item h4 {
        font-size: 13px;
    }
    
    .card-item p {
        font-size: 11px;
        margin-top: 3px;
    }
    
    .homeTitle {
        font-size: 13px;
        margin: 15px 0 8px 0;
        padding-left: 6px;
    }
    
    .card-grid {
        gap: 8px;
    }
}

@media screen and (min-width: 1600px) {
    .card-link {
        flex: 0 0 calc(25% - 8px);
        max-width: calc(25% - 8px);
    }
}
</style>
