<template>
     <div id="container">
       <iframe :src="src"></iframe>
    </div>
</template>

<script>
export default {
  name: 'HelloWorld',
  data () {
    return {
      src: 'http://wogeshi.lidongliang4444.cn/04tulingRobot/',
      toolArr:[],
      input:'',
        messageList: [],
        message: ""
    }
  },
    methods: {
        send() {
            if (this.message == "") {
                alert(this.$t('common.robotPlaceholder'));
                return;
            }
            this.messageList.push({
                message: this.message,
                isBoy: true
            });
            this.$http.post('http://www.tuling123.com/openapi/api',{
                'key': '79d56b3dcb2843c5a73deb42b458aeaa',
                ' info':this.message
            }).then(function(result) {
                console.log(result.data.text)
                this.messageList.push({
                    isBoy: false,
                    message: result.data.text
                });
                setTimeout(() => {
                    $('.content').scrollTop(9999999999);
                }, 10);
            }.bind(this))
            this.message = "";
        },
  },
  created() {
    }
    }
</script>

<style scoped>
 * {
        margin: 0;
        padding: 0;
        list-style: none;
        font-family: "微软雅黑";
      }
      body {
        overflow: hidden;
      }
      #container {
        width: 100%;
        min-height: 650px;
        background: var(--card-bg);
      }
      #container iframe{
        width: 100%;
        height: 753px;
        border: none;
      }
</style>
