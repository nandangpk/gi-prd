Rails.application.routes.draw do
  devise_for :users

  get "system", to: "system#index"

  get "up" => "rails/health#show", as: :rails_health_check

  root "dashboard#index"
end
