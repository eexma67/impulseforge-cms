const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const fs = require('fs');

const env = fs.readFileSync('.env.local', 'utf8');
env.split('\n').forEach(line => {
  const idx = line.indexOf('=');
  if (idx > 0) {
    const k = line.slice(0, idx).trim();
    const v = line.slice(idx + 1).trim();
    if (k && !k.startsWith('#')) process.env[k] = v;
  }
});

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) { console.error('MONGODB_URI not found in .env.local'); process.exit(1); }

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin','editor','user'], default: 'user' },
  active: { type: Boolean, default: true },
}, { timestamps: true });

const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: String, content: { type: String, required: true },
  type: { type: String, default: 'blog' },
  status: { type: String, default: 'draft' },
  category: String, tags: [String],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  seo: { metaTitle: String, metaDescription: String },
  views: { type: Number, default: 0 }, publishedAt: Date,
}, { timestamps: true });

const SettingSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  value: mongoose.Schema.Types.Mixed, label: String, group: { type: String, default: 'general' },
}, { timestamps: true });

const User    = mongoose.models.User    || mongoose.model('User',    UserSchema);
const Post    = mongoose.models.Post    || mongoose.model('Post',    PostSchema);
const Setting = mongoose.models.Setting || mongoose.model('Setting', SettingSchema);

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('✓ Connected to MongoDB');

  const email = process.env.SEED_ADMIN_EMAIL    || 'admin@impulseforge.io';
  const pass  = process.env.SEED_ADMIN_PASSWORD || 'Admin@123456';
  const existing = await User.findOne({ email });
  let admin;
  if (!existing) {
    admin = await User.create({ name: 'Admin', email, password: await bcrypt.hash(pass, 12), role: 'admin' });
    console.log(`✓ Admin created: ${email}`);
  } else {
    admin = existing;
    console.log(`→ Admin already exists: ${email}`);
  }

  const settings = [
    { key: 'siteName',    value: 'ImpulseForge',                 label: 'Site Name',     group: 'general' },
    { key: 'siteTagline', value: 'Every h[n] Precisely Crafted', label: 'Tagline',       group: 'general' },
    { key: 'contactEmail',value: 'hello@impulseforge.io',        label: 'Contact Email', group: 'general' },
  ];
  for (const s of settings) await Setting.findOneAndUpdate({ key: s.key }, s, { upsert: true });
  console.log('✓ Settings seeded');

  const slug = 'getting-started-with-rfsoc-gen3';
  if (!(await Post.findOne({ slug }))) {
    await Post.create({
      title: 'Getting Started with AMD RFSoC Gen3', slug,
      excerpt: 'A practical walkthrough of bringing up the ZU28DR for the first time.',
      content: '# Getting Started\n\nThis post covers the essentials of the ZU28DR RFSoC.\n\n## Clock Configuration\n\nThe first step is configuring the RF PLL correctly.',
      type: 'blog', status: 'published', category: 'RFSoC',
      tags: ['RFSoC','FPGA','JESD204B'], author: admin._id, publishedAt: new Date(),
    });
    console.log('✓ Sample post created');
  }

  await mongoose.disconnect();
  console.log('\n✅ Done!');
  console.log(`📧 ${email}`);
  console.log(`🔑 ${pass}`);
}

seed().catch(err => { console.error('Error:', err.message); process.exit(1); });
