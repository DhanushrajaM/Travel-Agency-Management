module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    staff_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    full_name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(100),
      unique: true
    },
    phone: {
      type: DataTypes.STRING(15)
    },
    password: {
      type: DataTypes.STRING(255)
    },
    role: {
      type: DataTypes.ENUM('admin','agent','manager'),
      allowNull: false,
      defaultValue: 'agent'
    }

  }, {
    timestamps: false
  });

  return User;
};
