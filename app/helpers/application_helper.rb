module ApplicationHelper
  def back_button(path)
    link_to path, class: "btn btn-warning btn-sm" do
      safe_join([tag.i(class: "fas fa-arrow-left"), " Back"])
    end
  end

  def record_fields(pairs)
    safe_join(pairs.map { |label, value| record_field(label, value) })
  end

  def record_field(label, value)
    content = value.presence || "-"
    control = if content.is_a?(ActiveSupport::SafeBuffer)
      tag.div(content, class: "form-control w-100 is-static")
    else
      tag.input(type: "text", value: content, class: "form-control w-100", disabled: true)
    end

    tag.div(class: "col-lg-2") do
      tag.div(class: "form-group") do
        safe_join([tag.label(label, class: "mb-0"), control])
      end
    end
  end

  def toastr_flash
    flash.each_with_object([]) do |(type, message), flash_messages|
      type = "success" if type == "notice"
      type = "error" if type == "alert"
      text = "<script>toastr.#{type}('#{message.to_s.delete("'")}', '', { closeButton: true, progressBar: true })</script>"
      flash_messages << text.html_safe if message
    end.join("\n").html_safe
  end
end
