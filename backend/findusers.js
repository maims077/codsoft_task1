const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://ahemadunnisam_db_user:maimuna6301@cluster0.xhoxe4i.mongodb.net/jobboard?retryWrites=true&w=majority&appName=Cluster0')
.then(async () => {
  const User = require('./models/User');
  const users = await User.find({role:'employer'});
  console.log(users.map(u => ({name: u.name, email: u.email})));
  process.exit();
})