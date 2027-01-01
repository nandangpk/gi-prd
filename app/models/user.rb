class User < ApplicationRecord
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable

  enum :admin, { non_admin: 0, admin: 1 }
  enum :status, { active: "active", suspend: "suspend" }

  validates :username, presence: true, uniqueness: true

  def admin?
    admin_before_type_cast == 1
  end
end
