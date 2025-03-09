package br.com.impostosimples

import android.content.Intent
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat

class SplashScreen : AppCompatActivity() {

    private lateinit var handler: Handler
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.splash_screen)
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }
    }

  override fun onResume() {
    super.onResume()
    // Initializing Handler.
    handler = Handler(Looper.getMainLooper())
    // Adding postDelayed and Runnable.
    handler.postDelayed({
      startActivity(Intent(this, MainActivity::class.java))
      finish()
    }, 3000)
  }

  override fun onPause() {
    super.onPause()
    // Setting the assigned Runnable to null to prevent its execution.
    handler.removeCallbacksAndMessages(null)
  }
}