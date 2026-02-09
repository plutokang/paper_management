<template>
  <div class="feedback-container">
    <el-card class="feedback-card">
      <template #header>
        <div class="card-header">
          <h2>意见反馈</h2>
        </div>
      </template>
      <el-alert
        type="info"
        title="提示"
        description="提交反馈前，请务必填写您的手机号码和邮箱，以便我们能够及时联系到您。"
        :closable="false"
        show-icon
        style="margin-bottom: 20px;"
      />
      <el-form :model="feedbackForm" ref="formRef" :rules="rules" label-width="100px">
        <el-form-item label="反馈内容" prop="content">
          <el-input
            v-model="feedbackForm.content"
            type="textarea"
            :rows="4"
            :maxlength="200"
            show-word-limit
            placeholder="请描述具体问题"
          />
        </el-form-item>
        
        <el-form-item label="图片" prop="imagePaths">
          <el-upload
            v-model:file-list="fileList"
            action="#"
            list-type="picture-card"
            :auto-upload="false"
            :limit="4"
            :on-change="handleFileChange"
            :on-remove="handleFileRemove"
          >
            <template #default>
              <el-icon><Plus /></el-icon>
            </template>
            <template #file="{ file }">
              <div>
                <img class="el-upload-list__item-thumbnail" :src="file.url" alt="" />
                <span class="el-upload-list__item-actions">
                  <span class="el-upload-list__item-preview" @click="handlePreview(file)">
                    <el-icon><zoom-in /></el-icon>
                  </span>
                  <span class="el-upload-list__item-delete" @click="handleFileRemove(file)">
                    <el-icon><Delete /></el-icon>
                  </span>
                </span>
              </div>
            </template>
          </el-upload>
          <el-dialog v-model="dialogVisible">
            <img w-full :src="dialogImageUrl" alt="Preview Image" />
          </el-dialog>
        </el-form-item>
        
        <el-form-item label="联系方式" prop="telephone" required>
          <el-input
            v-model="feedbackForm.telephone"
            placeholder="请输入手机号码"
            maxlength="11"
          />
        </el-form-item>
        
        <el-form-item label="邮箱" prop="email" required>
          <el-input
            v-model="feedbackForm.email"
            placeholder="请输入邮箱"
          />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="submitFeedback" :loading="isSubmitting">提交</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';
import { Delete, Plus, ZoomIn } from '@element-plus/icons-vue';
import type { UploadFile, UploadUserFile } from 'element-plus';

const dialogImageUrl = ref('');
const dialogVisible = ref(false);
const isSubmitting = ref(false);
const formRef = ref();

const fileList = ref<UploadUserFile[]>([]);

const feedbackForm = reactive({
  content: '',
  imagePaths: [] as string[],
  telephone: '',
  email: ''
});

const rules = reactive({
  content: [
    { required: true, message: '请输入反馈内容', trigger: 'blur' },
    { min: 5, message: '反馈内容不能少于5个字符', trigger: 'blur' }
  ],
  telephone: [
    { required: true, message: '请输入手机号码', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/, message: '请输入正确的邮箱地址', trigger: 'blur' }
  ]
});

const handleFileChange = (uploadFile: UploadFile) => {
  // 这里应该处理文件上传，将文件转换为base64或上传到服务器
  if (uploadFile.raw) {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target) {
        // 在实际场景中，这里应该将图片上传到服务器并获取URL
        // 为了演示，我们直接使用base64作为URL
        feedbackForm.imagePaths.push(e.target.result as string);
      }
    };
    reader.readAsDataURL(uploadFile.raw);
  }
};

const handleFileRemove = (file: UploadFile) => {
  // 从imagePaths中移除对应的图片URL
  const index = fileList.value.findIndex(item => item.uid === file.uid);
  if (index !== -1) {
    feedbackForm.imagePaths.splice(index, 1);
    fileList.value.splice(index, 1);
  }
};

const handlePreview = (file: UploadFile) => {
  dialogImageUrl.value = file.url!;
  dialogVisible.value = true;
};

// 在<script setup lang="ts">下方添加 mock 接口
const mockCreateFeedback = (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 1000); // 模拟1秒延迟
  });
};

const submitFeedback = async () => {
  if (!formRef.value) return;
  
  try {
    const valid = await formRef.value.validate();
    if (valid) {
      try {
        isSubmitting.value = true;
        // 用 mockCreateFeedback 替换 createFeedback
        await mockCreateFeedback({
          content: feedbackForm.content,
          imagePaths: feedbackForm.imagePaths,
          telephone: feedbackForm.telephone,
          email: feedbackForm.email
        });
        
        ElMessage.success('反馈提交成功');
        // 重置表单
        feedbackForm.content = '';
        feedbackForm.imagePaths = [];
        feedbackForm.telephone = '';
        feedbackForm.email = '';
        fileList.value = [];
      } catch (error) {
        ElMessage.error('提交失败，请稍后重试');
        console.error('提交反馈失败:', error);
      } finally {
        isSubmitting.value = false;
      }
    }
  } catch (error) {
    console.error('表单验证失败:', error);
    ElMessage.warning('请填写所有必填字段');
    return false;
  }
};
</script>

<style scoped>
.feedback-container {
  max-width: 800px;
  margin: 20px auto;
  padding: 0 20px;
}

.feedback-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
