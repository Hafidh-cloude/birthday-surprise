document.addEventListener('DOMContentLoaded', () => {
  // =========================================
  // SCENE 05 — REACHING YOUR STAR
  // Animation Controller
  // =========================================

  if (typeof gsap === 'undefined') {
    console.error('GSAP failed to load.');
    return;
  }

  const elements = {
    scene: document.querySelector('#scene05'),
    camera: document.querySelector('#sceneCamera'),

    starBackground: document.querySelector('#starBackground'),
    starGlow: document.querySelector('#starGlow'),

    reachingHand: document.querySelector('#reachingHand'),
    teacherIllustration: document.querySelector('#teacherIllustration'),

    dreamIntro: document.querySelector('#dreamIntro'),
    reachingText: document.querySelector('#reachingText'),
    finalMessage: document.querySelector('#finalMessage'),

    interactionHint: document.querySelector('#interactionHint'),
    continueJourney: document.querySelector('#continueJourney'),
  };

  // Check required elements
  const missingElements = Object.entries(elements)
    .filter(([, element]) => !element)
    .map(([name]) => name);

  if (missingElements.length > 0) {
    console.error('Missing Scene 05 elements:', missingElements);
    return;
  }

  // Event listener tombol Continue
  elements.continueJourney.addEventListener('click', () => {
    navigateWithTransition('wish.html');
  });

  // Scene state
  const SceneState = {
    DREAM: 'dream',
    REACHING: 'reaching',
    PORTAL: 'portal',
    HER_DREAM: 'her-dream',
    MESSAGE: 'message',
  };

  let currentState = SceneState.DREAM;
  let isAnimating = false;

  // =========================================
  // INITIAL SCENE
  // =========================================

  function playDreamIntro() {
    gsap.set(elements.dreamIntro, {
      autoAlpha: 0,
      y: 20,
    });

    gsap.set(elements.interactionHint, {
      autoAlpha: 0,
    });

    gsap.set(elements.camera, {
      scale: 1,
      transformOrigin: '50% 50%',
    });

    // Teacher ilustration
    gsap.set(elements.teacherIllustration, {
      autoAlpha: 0,
    });

    gsap.set(elements.reachingText, {
      autoAlpha: 0,
      y: 20,
    });

    gsap
      .timeline()
      .to(elements.dreamIntro, {
        autoAlpha: 1,
        y: 0,
        duration: 1.8,
        ease: 'power2.out',
      })
      .to(
        elements.interactionHint,
        {
          autoAlpha: 1,
          duration: 1,
          ease: 'power1.out',
        },
        '+=0.8',
      );

    gsap.set(elements.finalMessage, {
      autoAlpha: 0,
    });
  }

  // =========================================
  // REACHING — FIRST INTERACTION
  // =========================================

  function playReaching() {
    if (isAnimating || currentState !== SceneState.DREAM) return;

    isAnimating = true;
    currentState = SceneState.REACHING;

    // Prepare elements
    gsap.set(elements.reachingHand, {
      autoAlpha: 0,
    });

    gsap.set(elements.reachingText, {
      autoAlpha: 0,
      y: 20,
    });

    gsap.set(elements.starGlow, {
      autoAlpha: 0,
      scale: 0.5,
    });

    gsap.set(elements.teacherIllustration, {
      autoAlpha: 0,
    });

    gsap.set(elements.finalMessage, {
      autoAlpha: 0,
      y: 20,
    });

    const timeline = gsap.timeline({
      onComplete: () => {
        isAnimating = false;
      },
    });

    timeline

      // 1. Hide opening text
      .to(elements.dreamIntro, {
        autoAlpha: 0,
        y: -15,
        duration: 0.8,
        ease: 'power2.in',
      })

      .to(
        elements.interactionHint,
        {
          autoAlpha: 0,
          duration: 0.5,
        },
        '<',
      )

      // 2. Hand appears and reaches toward the star
      .to(elements.reachingHand, {
        autoAlpha: 1,
        yPercent: -22,
        duration: 2.5,
        ease: 'power2.out',
      })

      // 3. Pause before touching the star
      .to(
        {},
        {
          duration: 0.8,
        },
      )

      // 4. Final movement: hand touches the star
      .to(elements.reachingHand, {
        yPercent: '-=2',
        duration: 1,
        ease: 'power2.inOut',
      })

      // 5. Star starts glowing at the moment of touch
      .to(
        elements.starGlow,
        {
          autoAlpha: 1,
          scale: 1.5,
          duration: 1,
          ease: 'power2.out',
        },
        '<',
      )

      // 6. Text appears together with star glow
      .to(
        elements.reachingText,
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
        },
        '<',
      )

      // 7. Star gives a subtle pulse
      .to(elements.starGlow, {
        scale: 1.8,
        autoAlpha: 0.65,
        duration: 0.8,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: 1,
      })

      // 8. Star light expands and fills the screen
      .to(elements.starGlow, {
        scale: 20,
        autoAlpha: 1,
        duration: 3,
        ease: 'power2.in',
      })

      // 9. Hand and reaching text fade out
      .to(
        elements.reachingHand,
        {
          autoAlpha: 0,
          duration: 2,
          ease: 'power2.out',
        },
        '<',
      )
      .to(
        elements.reachingText,
        {
          autoAlpha: 0,
          duration: 2,
          ease: 'power2.out',
        },
        '<',
      )

      // 10. Classroom appears behind the fading light
      .to(elements.teacherIllustration, {
        autoAlpha: 1,
        duration: 2,
        ease: 'power2.out',
      })

      // 11. Golden light slowly fades away
      .to(elements.starGlow, {
        autoAlpha: 0,
        duration: 3,
        ease: 'power2.inOut',
      })

      // 12. Pause to let the classroom scene breathe
      .to(
        {},
        {
          duration: 2,
        },
      )

      // 13. A Little Message appears
      .to(elements.finalMessage, {
        autoAlpha: 1,
        y: 0,
        duration: 1.5,
        ease: 'power2.out',
      });
  }

  // =========================================
  // INTERACTION LISTENER
  // =========================================

  elements.scene.addEventListener('click', (event) => {
    if (event.target.closest('button')) return;

    if (currentState === SceneState.DREAM && !isAnimating) {
      playReaching();
    }
  });

  // Start Scene
  playDreamIntro();

  console.log('Scene 05 Animation Controller initialized.');
  console.log('Current state:', currentState);
});
