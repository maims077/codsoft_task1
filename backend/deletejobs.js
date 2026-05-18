const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://ahemadunnisam_db_user:maimuna6301@cluster0.xhoxe4i.mongodb.net/jobboard?retryWrites=true&w=majority&appName=Cluster0')
.then(async () => {
  const Job = require('./models/Job');
  await Job.deleteMany({});
  console.log('All jobs deleted!');
  process.exit();
})